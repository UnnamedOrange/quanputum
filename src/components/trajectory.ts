import {
  rotate,
  rotateState,
  rotations,
  type Vector,
} from "../quantum/bloch.ts";
import type { Operation } from "../quantum/gates.ts";
import type { State } from "../quantum/simulator.ts";

// The simulator supplies the actual endpoint. Invert the displayed gate(s)
// once to find the starting point, including the phase of the input column.
export function trajectory(
  end: Vector,
  state: State | undefined,
  op: Operation,
  count = 1,
) {
  let start = end,
    input = state;
  return rotations(op, count)
    .filter((r) => Math.abs(r.angle) > 1e-10)
    .reverse()
    .map((rotation) => {
      start = rotate(start, rotation, -1);
      input = input && rotateState(input, rotation, -1);
      return { start, input, rotation };
    })
    .reverse();
}

export function moves([x, y, z]: Vector, [a, b, c]: Vector) {
  return Math.hypot(y * c - z * b, z * a - x * c, x * b - y * a) > 1e-8;
}
