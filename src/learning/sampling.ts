import { chances, pure, repeat } from "../quantum/ensemble.ts";
import type { Circuit, Operation } from "../quantum/gates.ts";
import { simulate } from "../quantum/simulator.ts";

export interface Source {
  start: 0 | 1;
  hadamard: boolean;
}
export type Axis = "z" | "x";
export type Sampling = "fresh" | "same";

export function preparation(source: Source, axis: Axis): Circuit {
  const ops: Operation[] = [];
  if (source.start === 1) ops.push(["x", 0]);
  if (source.hadamard) ops.push(["h", 0]);
  if (axis === "x") ops.push(["h", 0]);
  return { width: 1, ops };
}
export function prepare(source: Source, axis: Axis) {
  return pure(simulate(preparation(source, axis)));
}

// Use the exact probabilities for the plot. A finite sample can fluctuate.
export function measurement(source: Source, axis: Axis) {
  const state = prepare(source, axis);
  const [zero, one] = chances(state);
  return { axis, state, zero, one, coordinate: zero - one };
}

// An ideal projective measurement prepares the observed eigenstate.
// Repeating it on the same qubit in the same basis gives the first result.
export function readings(
  source: Source,
  axis: Axis,
  mode: Sampling,
  shots: 1 | 100,
  random = Math.random,
) {
  const state = prepare(source, axis);
  const first = repeat(state, 1, random)[1];
  return Array.from({ length: shots }, (_, index) =>
    index === 0 || mode === "same" ? first : repeat(state, 1, random)[1],
  );
}
