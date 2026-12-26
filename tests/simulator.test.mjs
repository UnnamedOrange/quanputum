import assert from "node:assert/strict";
import test from "node:test";
import { gates } from "../src/quantum/gates.ts";
import {
  fidelity,
  probability,
  sample,
  simulate,
} from "../src/quantum/simulator.ts";
const run = (...ops) => simulate({ width: 3, ops });
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-12, `${a} ≠ ${b}`);
test("q0 is the least significant bit and controls do not commute", () => {
  close(probability(run(["x", 0])[1]), 1);
  close(probability(run(["x", 0], ["cx", 1, 0])[1]), 1);
  close(probability(run(["x", 0], ["cx", 0, 1], ["ccx", 1, 0, 2])[7]), 1);
  close(probability(run(["x", 0], ["x", 1], ["cswap", 0, 1, 2])[5]), 1);
});
test("global phase cancels and relative phase survives", () => {
  const bell = run(["h", 0], ["cx", 0, 1]);
  close(fidelity(bell, run(["h", 0], ["cx", 0, 1], ["z", 1])), 0);
  close(fidelity(run(["x", 1]), run(["y", 1])), 1);
  close(probability(bell[3]), 0.5);
  assert.deepEqual(
    sample(bell, 4, () => 0.7),
    [0, 0, 0, 4, 0, 0, 0, 0],
  );
});
test("all gates preserve norm", () => {
  for (const [gate, [angles, count]] of Object.entries(gates)) {
    const op = [
      gate,
      ...[0.1, 1.3, -0.8].slice(0, angles),
      ...[0, 1, 2].slice(0, count),
    ];
    const result = run(["ry", 1, 0], ["rx", 2, 1], ["h", 2], op);
    close(
      result.reduce((sum, v) => sum + probability(v), 0),
      1,
    );
  }
});
test("reject malformed and unbounded programs", () => {
  for (const op of [
    ["cx", 1, 1],
    ["h", -1],
    ["foo"],
    ["u", 0],
    ["p", NaN, 0],
    ["x", 3],
    ["x", 1.1],
  ])
    assert.throws(() => run(op));
  assert.throws(() => run(...Array(513).fill(["x", 0])));
  assert.throws(() => simulate({ width: 11, ops: [] }));
});
