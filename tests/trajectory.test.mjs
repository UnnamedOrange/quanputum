import assert from "node:assert/strict";
import test from "node:test";
import { trajectory } from "../src/components/trajectory.ts";
import { bloch, rotateState } from "../src/quantum/bloch.ts";
import { simulate } from "../src/quantum/simulator.ts";

test("the H playback visits the exact columns before, between and after the gates", () => {
  const h = ["h", 0];
  for (const basis of [0, 1]) {
    const end = simulate({ width: 1, ops: [h, h] }, basis);
    const [turn] = trajectory(bloch(end), end, h, 2);
    for (const count of [0, 1, 2]) {
      const column = rotateState(turn.input, turn.rotation, count / 2).flat();
      const expected = simulate(
        { width: 1, ops: Array(count).fill(h) },
        basis,
      ).flat();
      assert.ok(expected.every((a, i) => Math.abs(a - column[i]) < 1e-10));
    }
  }
});
