import assert from "node:assert/strict";
import test from "node:test";
import { circuitProgram } from "../src/lab/program.ts";
import {
  equatorCircuit,
  meridianCircuit,
  mixtureCircuit,
  pairCircuit,
  pairState,
} from "../src/learning/preparations.ts";
import { protocols } from "../src/learning/protocols.ts";
import { preparation } from "../src/learning/sampling.ts";
import { compileInput } from "../src/problems/judge.ts";
import { bloch } from "../src/quantum/bloch.ts";
import { average, chances, interfere } from "../src/quantum/ensemble.ts";
import { probability, simulate } from "../src/quantum/simulator.ts";
import { run } from "./python.mjs";

test("every guided circuit exports executable Python with the same complex amplitudes", () => {
  const circuits = [];
  for (const config of Object.values(protocols)) {
    for (const input of config.inputs) {
      for (const ops of [[], ...config.options.map((o) => o.ops)])
        circuits.push(compileInput(input, ops));
    }
  }
  for (const start of [0, 1])
    for (const hadamard of [false, true])
      for (const axis of ["z", "x"])
        circuits.push(preparation({ start, hadamard }, axis));
  for (const p of [0, 0.25, 0.39, 0.5, 0.75, 1]) {
    for (const sign of [1, -1])
      for (const axis of ["z", "x"])
        circuits.push(meridianCircuit(p, sign, axis));
    for (const axis of ["x", "y", "z"])
      circuits.push(equatorCircuit(2 * Math.PI * p, axis));
    for (const after of [true, false]) circuits.push(mixtureCircuit(p, after));
  }
  for (const pair of ["independent", "bell", "discarded"])
    for (const after of [true, false]) circuits.push(pairCircuit(pair, after));
  for (const circuit of circuits) {
    const source = circuitProgram(circuit);
    const result = run(source, [circuit.width]);
    assert.ok(result.circuits, source);
    const before = simulate(circuit).flat(),
      after = simulate(result.circuits[0]).flat();
    assert.equal(before.length, after.length);
    assert.ok(
      before.every((v, i) => Math.abs(v - after[i]) < 1e-12),
      source,
    );
  }
});
test("ignoring the auxiliary qubit reproduces dephasing at every setting", () => {
  for (const after of [false, true]) {
    for (let rate = 0; rate <= 100; rate++) {
      const state = simulate(mixtureCircuit(rate / 100, after));
      const expected = average(
        interfere(0, after ? "h" : "none", rate / 100).branches,
      );
      assert.ok(
        bloch(state, 0).every((v, i) => Math.abs(v - expected[i]) < 1e-12),
      );
    }
    const joint = simulate(pairCircuit("discarded", after)).map(probability);
    const target = chances(pairState("discarded", after));
    assert.ok(
      target.every((p, i) => Math.abs(p - joint[i] - joint[i + 4]) < 1e-12),
    );
  }
});
