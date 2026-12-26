import { useSyncExternalStore } from "react";
import type { Language } from "../identity.ts";
import type { Problem } from "../problems/model.ts";
import { runPython } from "../python/run.ts";
import { simulator } from "../quantum/device.ts";
import {
  active,
  interrupt,
  SubmissionQueue,
  type Submission,
} from "./queue.ts";

const historyLimit = 200;
interface Journal {
  attempts: Submission[];
  solved: string[];
  temporary: boolean;
  loaded: boolean;
}
let snapshot: Journal = {
  attempts: [],
  solved: [],
  temporary: false,
  loaded: false,
};
const listeners = new Set<() => void>();
function announce(patch: Partial<Journal>) {
  snapshot = { ...snapshot, ...patch };
  for (const listener of listeners) listener();
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}
export function useJournal() {
  return useSyncExternalStore(subscribe, () => snapshot);
}

function connect() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("quanputum.records", 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore("submissions", { keyPath: "id" });
      request.result.createObjectStore("solved");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(Error("Storage unavailable"));
  });
}
function unavailable() {
  announce({ temporary: true });
}

const ready = connect()
  .then(async (db) => {
    const tx = db.transaction(["submissions", "solved"]);
    const items = tx.objectStore("submissions").getAll();
    const keys = tx.objectStore("solved").getAllKeys();
    await new Promise<void>((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onabort = () => reject(tx.error);
    });
    const saved: Submission[] = items.result
      .filter((r) => Array.isArray(r.cases))
      .map((r) => (active(r.status) ? interrupt(r, "interrupted") : r));
    const attempts = [...snapshot.attempts, ...saved].sort(
      (a, b) => b.time - a.time,
    );
    announce({
      attempts,
      loaded: true,
      solved: [...new Set([...snapshot.solved, ...keys.result.map(String)])],
    });
    return db;
  })
  .catch(() => {
    announce({ temporary: true, loaded: true });
    return null;
  });

function publish(entry: Submission) {
  const attempts = snapshot.attempts.slice();
  const index = attempts.findIndex((a) => a.id === entry.id);
  if (index < 0) attempts.unshift(entry);
  else attempts[index] = entry;
  const solved =
    entry.status === "accepted"
      ? [...new Set([...snapshot.solved, entry.problem])]
      : snapshot.solved;
  const expired = attempts.filter((a) => !active(a.status)).slice(historyLimit);
  announce({
    attempts: expired.length
      ? attempts.filter((a) => !expired.includes(a))
      : attempts,
    solved,
  });
  // Persist completed cases as they settle, not transient "running" renders.
  if (
    entry.status === "running" &&
    entry.cases.some((c) => c.status === "running")
  )
    return;
  void ready
    .then((db) => {
      if (!db) return;
      const tx = db.transaction(["submissions", "solved"], "readwrite");
      tx.onabort = unavailable;
      const store = tx.objectStore("submissions");
      store.put(entry);
      for (const item of expired) store.delete(item.id);
      if (entry.status === "accepted")
        tx.objectStore("solved").put(true, entry.problem);
    })
    .catch(unavailable);
}

const queue = new SubmissionQueue(simulator, publish);
export function submit(problem: Problem, source: string, language: Language) {
  return queue.enqueue(problem, source, async (code, width, signal) => {
    const result = await runPython(code, [width], signal, () => {}, language);
    return "error" in result
      ? result
      : {
          output: result.output,
          pythonMs: result.pythonMs,
          circuit: result.circuits[0],
        };
  });
}
export function cancel(id: string) {
  queue.cancel(id);
}

// Commit the imported records in one transaction. Existing IDs win.
export async function mergeJournal(records: Submission[], solved: string[]) {
  const db = await ready;
  const existing = new Set(snapshot.attempts.map((s) => s.id));
  const additions = records.filter((s) => !existing.has(s.id));
  if (!additions.length && !solved.some((id) => !snapshot.solved.includes(id)))
    return;
  if (!db) throw Error("Storage unavailable");
  if (snapshot.attempts.length + additions.length > historyLimit)
    throw Error("History capacity exceeded");
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(["submissions", "solved"], "readwrite");
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error);
    const store = tx.objectStore("submissions");
    for (const entry of additions) store.add(entry);
    for (const id of solved) tx.objectStore("solved").put(true, id);
  });
  announce({
    attempts: [...snapshot.attempts, ...additions].sort(
      (a, b) => b.time - a.time,
    ),
    solved: [...new Set([...snapshot.solved, ...solved])],
  });
}
