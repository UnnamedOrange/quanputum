import { useEffect, useRef, useState } from "react";
import type { Diagnostic, Failure } from "../execution";
import { useLanguage } from "../language";
import { compileInput } from "../problems/judge";
import type { Example, Problem } from "../problems/model";
import { runPython } from "../python/run";
import { execute as dispatch, simulator } from "../quantum/device";
import type { Circuit } from "../quantum/gates";
import type { State } from "../quantum/simulator";
import { submit, useJournal } from "../submissions/journal";
import { active } from "../submissions/queue";

export interface Report {
  source: string;
  output: string;
  status?: Failure;
  error?: Diagnostic;
  pythonMs?: number;
  line?: number;
  circuit?: Circuit;
  state?: State;
}
export function useRunner(
  draft: string,
  problem: Problem | undefined,
  example?: Example,
) {
  const { lang } = useLanguage();
  const { attempts } = useJournal();
  // undefined follows the latest saved result until the user runs or clears.
  const [submissionId, select] = useState<string | null>();
  const submission =
    submissionId === undefined
      ? attempts.find(
          (a) =>
            a.problem === problem?.id &&
            (active(a.status) || a.source === draft),
        )
      : attempts.find((a) => a.id === submissionId);
  const [busy, setBusy] = useState<"loading" | "running" | null>(null);
  const [report, setReport] = useState<Report>();
  const controller = useRef<AbortController | null>(null);
  useEffect(() => () => controller.current?.abort(), []);
  function stop() {
    controller.current?.abort();
    controller.current = null;
    setBusy(null);
  }
  function clear() {
    setReport(undefined);
    select(null);
  }
  async function execute(
    source: string,
    width: number,
    action: "run" | "submit",
  ) {
    if (controller.current) return;
    clear();
    if (problem && action === "submit") {
      select(submit(problem, source, lang));
      return;
    }
    const current = new AbortController();
    controller.current = current;
    setBusy("loading");
    const next: Report = { source, output: "" };
    try {
      const value = await runPython(
        source,
        [width],
        current.signal,
        () => setBusy("running"),
        lang,
      );
      if (current.signal.aborted) return;
      next.output = value.output;
      next.pythonMs = value.pythonMs;
      if ("error" in value) {
        next.status = value.status;
        next.error = value.error;
        next.line = value.line;
      } else {
        const circuit = value.circuits[0];
        const result = await dispatch(
          simulator,
          {
            id: crypto.randomUUID(),
            circuit: example ? compileInput(example, circuit.ops) : circuit,
            readout: { kind: "statevector" },
          },
          current.signal,
        );
        if (result.kind === "statevector") {
          next.circuit = circuit;
          next.state = result.state;
        }
      }
    } catch (error) {
      next.status = "system-error";
      next.error = String(error);
    }
    if (current.signal.aborted) return;
    controller.current = null;
    setReport(next);
    setBusy(null);
  }
  return { busy, report, submission, execute, stop, clear };
}
