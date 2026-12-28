import assert from "node:assert/strict";
import test from "node:test";
import { measurement, readings } from "../src/learning/sampling.ts";

test("direct and rotated measurements distinguish only the promised preparations", () => {
  for (const [source, z, x] of [
    [{ start: 0, hadamard: false }, 1, 0.5],
    [{ start: 1, hadamard: false }, 0, 0.5],
    [{ start: 0, hadamard: true }, 0.5, 1],
    [{ start: 1, hadamard: true }, 0.5, 0],
  ]) {
    for (const [axis, p] of [
      ["z", z],
      ["x", x],
    ]) {
      const { zero, one, coordinate } = measurement(source, axis);
      assert.ok(Math.abs(coordinate - (2 * p - 1)) < 1e-12);
      assert.ok(Math.abs(zero - p) < 1e-12);
      assert.ok(Math.abs(one - (1 - p)) < 1e-12);
    }
  }
});
test("fresh preparations draw independently, repeated ideal readout reuses the first result", () => {
  const generator = { start: 0, hadamard: true };
  for (const first of [0, 1]) {
    let n = first;
    const alternating = () => (n++ % 2 ? 0.75 : 0.25);
    assert.deepEqual(
      readings(generator, "z", "fresh", 100, alternating),
      Array.from({ length: 100 }, (_, i) => (i + first) % 2),
    );
    assert.equal(n, 100 + first);
    assert.deepEqual(
      readings(generator, "z", "same", 100, alternating),
      Array(100).fill(first),
    );
    assert.equal(n, 101 + first);
    assert.deepEqual(readings(generator, "z", "fresh", 1, alternating), [
      1 - first,
    ]);
  }
});

test("restoring the starting bit can give a negative coordinate but never a negative reading", () => {
  for (const start of [0, 1]) {
    const input = { start, hadamard: true };
    const result = readings(input, "x", "fresh", 100);
    assert.deepEqual(result, Array(100).fill(start));
    assert.ok(
      Math.abs(measurement(input, "x").coordinate - (start === 1 ? -1 : 1)) <
        1e-12,
    );
    assert.ok(Math.abs(measurement(input, "z").coordinate) < 1e-12);
  }
});
