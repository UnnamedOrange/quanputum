import type { Diagnostic, ExecutionError, Failure } from "../execution.ts";
import { assess, type Outcome } from "../problems/judge.ts";
import type { Example, Problem } from "../problems/model.ts";
import type { QuantumDevice } from "../quantum/device.ts";
import type { Circuit } from "../quantum/gates.ts";

export type Phase =
  | "queued"
  | "running"
  | "accepted"
  | "wrong"
  | Failure
  | "cancelled"
  | "interrupted";
export interface CaseRecord {
  example: Example;
  status: Phase;
  outcome?: Outcome;
  error?: Diagnostic;
  pythonMs?: number;
  line?: number;
}
export interface Submission {
  id: string;
  problem: string;
  time: number;
  source: string;
  status: Phase;
  device: string;
  cases: CaseRecord[];
  output: string;
}
export type Compiler = (
  source: string,
  width: number,
  signal: AbortSignal,
) => Promise<
  { output: string; pythonMs?: number } & (
    | { circuit: Circuit }
    | ExecutionError
  )
>;
interface Work {
  problem: Problem;
  entry: Submission;
  controller: AbortController;
  compile: Compiler;
}
export function active(phase: Phase) {
  return phase === "queued" || phase === "running";
}
export function failed(phase: Phase) {
  return (
    !active(phase) &&
    phase !== "accepted" &&
    phase !== "cancelled" &&
    phase !== "interrupted"
  );
}
export function passed(entry: Submission) {
  return entry.cases.filter((c) => c.status === "accepted").length;
}
export function interrupt(
  entry: Submission,
  status: "cancelled" | "interrupted",
): Submission {
  return {
    ...entry,
    status,
    cases: entry.cases.map((c) => (active(c.status) ? { ...c, status } : c)),
  };
}

export class SubmissionQueue {
  private readonly device: QuantumDevice;
  private readonly publish: (entry: Submission) => void;
  private readonly jobs = new Map<string, Work>();
  private draining = false;

  constructor(device: QuantumDevice, publish: (entry: Submission) => void) {
    this.device = device;
    this.publish = publish;
  }

  enqueue(problem: Problem, source: string, compile: Compiler) {
    const entry: Submission = {
      id: crypto.randomUUID(),
      problem: problem.id,
      time: Date.now(),
      source,
      status: "queued",
      device: this.device.capabilities.name,
      output: "",
      cases: problem.cases.map((example) => ({ example, status: "queued" })),
    };
    this.jobs.set(entry.id, {
      problem,
      entry,
      controller: new AbortController(),
      compile,
    });
    this.publish(entry);
    if (!this.draining) void this.drain();
    return entry.id;
  }

  cancel(id: string) {
    const job = this.jobs.get(id);
    if (!job) return;
    this.jobs.delete(id);
    job.controller.abort();
    this.publish(interrupt(job.entry, "cancelled"));
  }

  private async drain() {
    this.draining = true;
    try {
      for (const [id, job] of this.jobs) {
        try {
          await this.run(job);
        } catch (error) {
          if (!job.controller.signal.aborted) {
            const cases = job.entry.cases.map((c) =>
              active(c.status)
                ? {
                    ...c,
                    status: "system-error" as const,
                    error: String(error),
                  }
                : c,
            );
            this.publish({ ...job.entry, cases, status: "system-error" });
          }
        } finally {
          this.jobs.delete(id);
        }
      }
    } finally {
      this.draining = false;
    }
  }

  private async run(job: Work) {
    const { signal } = job.controller;
    const cache = new Map<number, Awaited<ReturnType<Compiler>>>();
    const update = (index: number, patch: Partial<CaseRecord>) => {
      signal.throwIfAborted();
      const cases = job.entry.cases.slice();
      cases[index] = { ...cases[index], ...patch };
      job.entry = { ...job.entry, status: "running", cases };
      this.publish(job.entry);
    };
    for (const [i, { example }] of job.entry.cases.entries()) {
      const { width } = example;
      update(i, { status: "running" });
      try {
        let built = cache.get(width);
        if (!built) {
          built = await job.compile(job.entry.source, width, signal);
          signal.throwIfAborted();
          cache.set(width, built);
          if (built.output)
            job.entry = {
              ...job.entry,
              output:
                job.entry.output + "[n=" + width + "]\n" + built.output + "\n",
            };
        }
        if ("error" in built)
          update(i, {
            status: built.status,
            pythonMs: built.pythonMs,
            error: built.error,
            line: built.line,
          });
        else {
          const outcome = await assess(
            this.device,
            job.problem,
            example,
            built.circuit,
            job.entry.id + ":" + i,
            signal,
          );
          update(i, {
            status: outcome.reason ? "wrong" : "accepted",
            outcome,
            pythonMs: built.pythonMs,
          });
        }
      } catch (e) {
        signal.throwIfAborted();
        update(i, { status: "system-error", error: String(e) });
      }
      // Yield between cases so rendering and cancellation remain responsive.
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
    signal.throwIfAborted();
    const { cases } = job.entry;
    const status = cases.find((c) => failed(c.status))?.status ?? "accepted";
    this.publish({ ...job.entry, status });
  }
}
