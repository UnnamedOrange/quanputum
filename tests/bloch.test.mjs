import assert from "node:assert/strict";
import test from "node:test";
import {
  bloch,
  density,
  rotate,
  rotateState,
  rotations,
} from "../src/quantum/bloch.ts";
import {
  average,
  chances,
  interfere,
  pure,
  repeat,
} from "../src/quantum/ensemble.ts";
import { gates } from "../src/quantum/gates.ts";
import { simulate } from "../src/quantum/simulator.ts";

const state = (...ops) => simulate({ width: 1, ops });
const h = ["h", 0],
  x = ["x", 0],
  s = ["s", 0];
function close(actual, expected, label = "") {
  assert.equal(actual.length, expected.length, label);
  actual.forEach((value, i) =>
    assert.ok(
      Math.abs(value - expected[i]) < 1e-10,
      label + " [" + actual + "] vs [" + expected + "]",
    ),
  );
}
test("the six axial states and their phase conventions", () => {
  for (const [ops, r] of [
    [[], [0, 0, 1]],
    [[x], [0, 0, -1]],
    [[h], [1, 0, 0]],
    [
      [x, h],
      [-1, 0, 0],
    ],
    [
      [h, s],
      [0, 1, 0],
    ],
    [
      [x, h, s],
      [0, -1, 0],
    ],
  ]) {
    const psi = state(...ops);
    close(bloch(psi), r);
    close(bloch(psi.map(([re, im]) => [-im, re])), r);
  }
});
test("the density operator retains coherence in a pure state", () => {
  close(density(bloch(state(h))).flat(), [0.5, 0, 0.5, 0, 0.5, 0, 0.5, 0]);
  close(density(bloch(state(h, s))).flat(), [0.5, 0, 0, -0.5, 0, 0.5, 0.5, 0]);
  close(density([0, 0, 0]).flat(), [0.5, 0, 0, 0, 0, 0, 0.5, 0]);
});
test("each one-qubit rotation reproduces the simulated endpoint", () => {
  const angles = [-3.142, 1.31, 2.13];
  const starts = [[], [x], [h], [h, s], [["u", 0.77, -1.23, 0.4, 0]]];
  for (const [gate, [count, wires]] of Object.entries(gates)) {
    if (wires !== 1) continue;
    for (const sign of [1, -1]) {
      const op = [gate, ...angles.slice(0, count).map((a) => a * sign), 0];
      for (const start of starts) {
        for (const count of [1, 2]) {
          let input = state(...start);
          for (const rotation of rotations(op, count)) {
            for (const fraction of [0, 0.25, 0.5, 0.75, 1]) {
              close(
                bloch(rotateState(input, rotation, fraction)),
                rotate(bloch(input), rotation, fraction),
                gate,
              );
            }
            const output = rotateState(input, rotation);
            close(rotateState(output, rotation, -1).flat(), input.flat(), gate);
            input = output;
          }
          const expected = state(...start, ...Array(count).fill(op));
          close(input.flat(), expected.flat(), gate);
        }
      }
    }
  }
  assert.throws(() => rotations(["cx", 0, 1]));
  assert.throws(() =>
    rotateState(simulate({ width: 2, ops: [] }), rotations(x)[0]),
  );
});
test("X and H are half-turns about different axes", () => {
  const [flip] = rotations(x),
    [tilt] = rotations(h);
  close(rotate([0, 0, -1], flip), [0, 0, 1]);
  close(rotate([0, 0, 1], flip, 0.5), [0, -1, 0]);
  close(rotate([0, 0, 1], tilt), [1, 0, 0]);
  close(rotate([1, 0, 0], tilt), [0, 0, 1]);
  close(rotate([0, 0, 1], { ...tilt, angle: 2 * Math.PI }), [0, 0, 1]);
  close(rotate([0, 0, 0], tilt), [0, 0, 0]);
  close(rotate([0.5, 0, 0], tilt), [0, 0, 0.5]);
});
test("a Bell pair is pure but neither qubit has a direction of its own", () => {
  const bell = simulate({ width: 2, ops: [h, ["cx", 0, 1]] });
  for (const wire of [0, 1]) close(bloch(bell, wire), [0, 0, 0]);
  const product = simulate({ width: 2, ops: [h, ["x", 1]] });
  close(bloch(product, 0), [1, 0, 0]);
  close(bloch(product, 1), [0, 0, -1]);
  assert.throws(() => bloch(bell, 2));
  assert.throws(() => bloch(bell, -1));
});
test("discarding a measurement and preserving a superposition have different readouts", () => {
  for (const basis of [0, 1]) {
    for (const m of [0, 0.03, 0.25, 0.5, 0.89, 1]) {
      const sign = basis === 0 ? 1 : -1;
      const direct = interfere(basis, "none", m);
      close(chances(direct.branches), [0.5, 0.5]);
      close(average(direct.branches), [sign * (1 - m), 0, 0]);
      const decoded = interfere(basis, "h", m);
      const expected = [1 - m / 2, m / 2];
      close(
        chances(decoded.branches),
        basis === 0 ? expected : expected.reverse(),
      );
      close(average(decoded.branches), [0, 0, sign * (1 - m)]);
      close(average(interfere(basis, "x", m).branches), [sign * (1 - m), 0, 0]);
      close(average(interfere(basis, "z", m).branches), [
        -sign * (1 - m),
        0,
        0,
      ]);
      if (m === 0) {
        close(decoded.paths[0], [0.5, 0.5 * sign]);
        close(decoded.paths[1], [0.5, -0.5 * sign]);
      }
    }
  }
  for (const p of [-1, 1.1, NaN]) assert.throws(() => interfere(0, "none", p));
});
test("a classical mixture combines counts without cross terms", () => {
  const z = [
    { weight: 0.5, state: state() },
    { weight: 0.5, state: state(x) },
  ];
  const xBasis = [
    { weight: 0.5, state: state(h) },
    { weight: 0.5, state: state(x, h) },
  ];
  for (const ensemble of [z, xBasis]) {
    close(average(ensemble), [0, 0, 0]);
    close(chances(ensemble), [0.5, 0.5]);
  }
  const numbers = [0.1, 0.7, 0.3, 0.9, 0, 0, 0, 0];
  assert.deepEqual(
    repeat(z, 4, () => numbers.shift()),
    [2, 2],
  );
  assert.deepEqual(repeat(pure(state(h, h)), 100), [100, 0]);
  assert.deepEqual(repeat(interfere(1, "h").branches, 10), [0, 10]);
});
