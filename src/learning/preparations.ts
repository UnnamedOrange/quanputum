import { pure, type Ensemble } from "../quantum/ensemble.ts";
import type { Circuit, Operation } from "../quantum/gates.ts";
import { simulate } from "../quantum/simulator.ts";

export function meridianCircuit(
  p: number,
  sign: 1 | -1,
  axis: "z" | "x" = "z",
): Circuit {
  if (!(p >= 0 && p <= 1)) throw RangeError("Invalid probability");
  const ops: Operation[] = [["ry", sign * 2 * Math.asin(Math.sqrt(p)), 0]];
  if (axis === "x") ops.push(["h", 0]);
  return { width: 1, ops };
}
export function meridian(p: number, sign: 1 | -1 = 1) {
  return simulate(meridianCircuit(p, sign));
}

export type Readout = "z" | "x" | "y";
export function equatorCircuit(angle: number, axis: Readout): Circuit {
  const ops: Operation[] = [
    ["h", 0],
    ["p", angle, 0],
  ];
  if (axis === "y") ops.push(["sdg", 0]);
  if (axis !== "z") ops.push(["h", 0]);
  return { width: 1, ops };
}

export function equator(angle: number, axis: Readout) {
  return simulate(equatorCircuit(angle, axis));
}

// An unread environment wire gives the same reduced state as a discarded
// measurement. Its two conditional states have overlap 1 − rate.
export function mixtureCircuit(rate: number, after: boolean): Circuit {
  if (!(rate >= 0 && rate <= 1))
    throw RangeError("Invalid measurement fraction");
  const ops: Operation[] = [["h", 0]];
  if (rate === 1) ops.push(["cx", 0, 1]);
  else if (rate > 0) ops.push(["cry", 2 * Math.acos(1 - rate), 0, 1]);
  if (after) ops.push(["h", 0]);
  return { width: rate === 0 ? 1 : 2, ops };
}
export type Pair = "independent" | "bell" | "discarded";
function pairReadout(rotate: boolean): Operation[] {
  return rotate
    ? [
        ["h", 0],
        ["h", 1],
      ]
    : [];
}
export function pairCircuit(pair: Pair, rotateBoth: boolean): Circuit {
  const ops: Operation[] = [["h", 0]];
  ops.push(pair === "independent" ? ["h", 1] : ["cx", 0, 1]);
  if (pair === "discarded") ops.push(["cx", 0, 2]);
  return {
    width: pair === "discarded" ? 3 : 2,
    ops: [...ops, ...pairReadout(rotateBoth)],
  };
}
export function pairState(pair: Pair, rotateBoth: boolean): Ensemble {
  if (pair !== "discarded")
    return pure(simulate(pairCircuit(pair, rotateBoth)));
  const ops = pairReadout(rotateBoth);
  return [0, 3].map((basis) => ({
    weight: 0.5,
    state: simulate({ width: 2, ops }, basis),
  }));
}
export function rotated(angle: number) {
  const op: Operation = ["ry", (angle * Math.PI) / 180, 0];
  return { op, state: simulate({ width: 1, ops: [op] }) };
}
