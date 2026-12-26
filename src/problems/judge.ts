import {
  execute,
  simulateCompiled,
  type QuantumDevice,
} from "../quantum/device.ts";
import {
  validate,
  type Circuit,
  type Gate,
  type Operation,
} from "../quantum/gates.ts";
import { fidelity, type State } from "../quantum/simulator.ts";
import type { Example, Problem } from "./model.ts";

export type Violation =
  | { kind: "required"; name: Gate }
  | { kind: "gate"; name: string }
  | { kind: "connection"; op: Operation }
  | { kind: "budget"; count: number; limit: number }
  | { kind: "state" };

export interface Outcome {
  example: Example;
  circuit: Circuit;
  actual: State;
  expected: State;
  score: number;
  reason?: Violation;
}

export const tolerance = 1e-8;

function violation(problem: Problem, circuit: Circuit): Violation | undefined {
  if (problem.introduces && !circuit.ops.length)
    return { kind: "required", name: problem.introduces[0] };
  for (const op of circuit.ops) {
    if (!problem.allowed.includes(op[0]))
      return { kind: "gate", name: op[0].toUpperCase() };
    const links = problem.connections?.filter((c) => c[0] === op[0]);
    if (
      links?.length &&
      !links.some((c) => c.every((item, i) => item === op[i]))
    )
      return { kind: "connection", op };
  }
  if (circuit.ops.length > problem.budget)
    return { kind: "budget", count: circuit.ops.length, limit: problem.budget };
}

export function compileInput(
  { width, basis, prepare }: Pick<Example, "width" | "basis" | "prepare">,
  ops: readonly Operation[],
): Circuit {
  const init: Operation[] = [];
  for (let q = 0; q < width; q++) if ((basis >> q) & 1) init.push(["x", q]);
  return { width, ops: [...init, ...prepare, ...ops] };
}

export async function assess(
  device: QuantumDevice,
  problem: Problem,
  example: Example,
  circuit: Circuit,
  id: string,
  signal: AbortSignal,
): Promise<Outcome> {
  if (circuit.width !== example.width) throw Error("Circuit width mismatch.");
  validate(circuit);
  const expected = simulateCompiled(compileInput(example, example.target));
  const result = await execute(
    device,
    {
      id,
      circuit: compileInput(example, circuit.ops),
      readout: { kind: "statevector" },
    },
    signal,
  );
  if (result.kind !== "statevector") throw Error("Exact amplitudes required.");
  const actual = result.state;
  const score = fidelity(actual, expected);
  const reason =
    violation(problem, circuit) ??
    (score >= 1 - tolerance ? undefined : { kind: "state" as const });
  return {
    example,
    circuit,
    actual,
    expected,
    score,
    ...(reason ? { reason } : {}),
  };
}

export async function evaluate(
  device: QuantumDevice,
  problem: Problem,
  circuits: Circuit[],
  signal: AbortSignal,
) {
  const outcomes: Outcome[] = [];
  for (const [index, example] of problem.cases.entries()) {
    const circuit = circuits.find((c) => c.width === example.width);
    if (!circuit) throw Error(`Missing circuit from solve(${example.width}).`);
    outcomes.push(
      await assess(device, problem, example, circuit, String(index), signal),
    );
  }
  return outcomes;
}
