import { bloch, type Vector } from "./bloch.ts";
import type { Operation } from "./gates.ts";
import { probability, sample, simulate, type State } from "./simulator.ts";

export interface Branch {
  weight: number;
  state: State;
}
export type Ensemble = readonly Branch[];
export const pure = (state: State): Ensemble => [{ weight: 1, state }];

export function chances(branches: Ensemble) {
  return branches[0].state.map((_, j) =>
    branches.reduce(
      (p, { weight, state }) => p + weight * probability(state[j]),
      0,
    ),
  );
}
export function average(branches: Ensemble, wire = 0): Vector {
  let x = 0,
    y = 0,
    z = 0;
  for (const { state, weight } of branches) {
    const [a, b, c] = bloch(state, wire);
    x += a * weight;
    y += b * weight;
    z += c * weight;
  }
  return [x, y, z];
}

// Draw the preparation independently for every shot, then sample its state.
// This retains classical alternatives without adding their amplitudes.
export function repeat(
  branches: Ensemble,
  shots: number,
  random = Math.random,
) {
  if (branches.length === 1) return sample(branches[0].state, shots, random);
  const counts = branches.map(() => 0);
  for (let i = 0; i < shots; i++) {
    let p = random(),
      j = 0;
    while (j < branches.length - 1 && p >= branches[j].weight)
      p -= branches[j++].weight;
    counts[j]++;
  }
  const totals = branches[0].state.map(() => 0);
  counts.forEach((count, i) => {
    if (count)
      sample(branches[i].state, count, random).forEach((c, j) => {
        totals[j] += c;
      });
  });
  return totals;
}

export type Analyzer = "none" | "x" | "z" | "h";

// Prepare H|basis⟩. In a fraction of runs measure in Z and discard the result.
// The two conditional branches evolve separately under the selected gate.
export function interfere(basis: number, gate: Analyzer, measured = 0) {
  if (!(measured >= 0 && measured <= 1))
    throw RangeError("Invalid measurement fraction");
  const run = (ops: Operation[], initial = basis) =>
    simulate({ width: 1, ops }, initial);
  const preparation: Operation = ["h", 0];
  const before = run([preparation]);
  const ops: Operation[] = gate === "none" ? [] : [[gate, 0]];
  const coherent = run([preparation, ...ops]);
  const alternatives = before.map((v, i) => ({
    weight: probability(v) * measured,
    state: run(ops, i),
  }));
  const branches = [
    { weight: 1 - measured, state: coherent },
    ...alternatives,
  ].filter((b) => b.weight > 0);
  // H, X and Z are real. Group contributions by destination before squaring.
  const paths = before.map((_, j) =>
    alternatives.map(({ state }, i) => before[i][0] * state[j][0]),
  );
  return { before, branches, paths, ops };
}
