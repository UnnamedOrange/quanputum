import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { protocols } from "../src/learning/protocols.ts";
import { topics } from "../src/learning/topics.ts";
import { compileInput } from "../src/problems/judge.ts";
import { validate } from "../src/quantum/gates.ts";
import { probability, simulate } from "../src/quantum/simulator.ts";

function evaluate(id, variant, input = 0) {
  const { inputs, options } = protocols[id];
  return simulate(compileInput(inputs[input], options[variant].ops));
}
function percentages(id, variant, input) {
  return evaluate(id, variant, input).map((a) =>
    Math.round(100 * probability(a)),
  );
}
function almost(actual, expected) {
  assert.equal(actual.length, expected.length);
  actual
    .flat()
    .forEach((x, i) =>
      assert.ok(
        Math.abs(x - expected.flat()[i]) < 1e-12,
        x + " != " + expected.flat()[i],
      ),
    );
}

test("every experiment circuit uses valid gates and named preparations", () => {
  for (const [id, protocol] of Object.entries(protocols)) {
    assert.ok(topics.some((t) => t.id === id));
    assert.equal(protocol.focus.length, 2);
    assert.ok(protocol.focus.every((s) => s.trim()));
    assert.ok(protocol.inputs.length > 0 && protocol.options.length > 0);
    assert.equal(
      new Set(protocol.inputs.map((p) => p.name)).size,
      protocol.inputs.length,
    );
    for (const input of protocol.inputs) {
      for (const { ops, label } of protocol.options) {
        assert.ok(
          typeof label === "string"
            ? label.trim()
            : label.length === 2 && label.every((s) => s.trim()),
        );
        const circuit = compileInput(input, ops);
        validate(circuit);
        const norm = simulate(circuit).reduce(
          (total, v) => total + probability(v),
          0,
        );
        assert.ok(Math.abs(norm - 1) < 1e-12);
      }
    }
  }
});

test("the wiring examples preserve every unselected bit for all control inputs", () => {
  for (const [id, fn] of [
    ["wires", (n, i) => n ^ (1 << i)],
    [
      "control",
      (n, i) => (i === 0 ? n ^ ((n & 1) << 1) : i === 1 ? n ^ (n >> 1) : n),
    ],
    [
      "both",
      (n, i) =>
        n ^ ((i === 0 ? (n ^ (n >> 1)) & 1 : Number((n & 3) === 3)) << 2),
    ],
    [
      "swap",
      (n, i) => {
        const left = n >> 1,
          right = n & 1;
        return i === 0
          ? ((left ^ right) << 1) | right
          : i === 1
            ? ((left ^ right) << 1) | left
            : (right << 1) | left;
      },
    ],
  ]) {
    const { inputs, options } = protocols[id];
    for (const [i, { basis }] of inputs.entries())
      for (const j of options.keys()) {
        assert.equal(
          percentages(id, j, i).indexOf(100),
          fn(basis, j),
          id + " input " + basis,
        );
      }
  }
});

test("preparations and analyzers distinguish signs, phases and controlled phases", () => {
  assert.deepEqual(percentages("product", 0), [50, 50, 0, 0]);
  assert.deepEqual(percentages("product", 0, 1), [0, 0, 50, 50]);
  assert.deepEqual(percentages("product", 2), [25, 25, 25, 25]);
  assert.deepEqual(percentages("sign", 1), [100, 0]);
  assert.deepEqual(percentages("sign", 2), [0, 100]);
  almost(evaluate("roots", 1), evaluate("roots", 2));
  almost(evaluate("roots", 3), evaluate("sign", 0));
  almost(evaluate("branch", 1), [
    [0.5, 0],
    [0.5, 0],
    [0.5, 0],
    [-0.5, 0],
  ]);
  assert.deepEqual(percentages("branch", 2), [50, 0, 0, 50]);
  almost(
    evaluate("angles", 1),
    evaluate("angles", 0).map(([re, im]) => [im, -re]),
  );
  assert.deepEqual(percentages("angles", 2), percentages("angles", 3));
  assert.deepEqual(percentages("conditional", 2), [100, 0, 0, 0]);
  assert.deepEqual(percentages("conditional", 3), [50, 50, 0, 0]);
  assert.deepEqual(percentages("conditional", 4), [100, 0, 0, 0]);
});
test("inverse order, reflection and Fourier phases agree with the derivations", () => {
  for (const input of [0, 1]) {
    assert.equal(percentages("inverse", 1, input)[input], 100);
    assert.ok(percentages("inverse", 2, input)[input] < 100);
  }
  almost(evaluate("search", 0), [
    [-0.5, 0],
    [0.5, 0],
    [0.5, 0],
    [0.5, 0],
  ]);
  almost(evaluate("search", 1), [
    [-1, 0],
    [0, 0],
    [0, 0],
    [0, 0],
  ]);
  assert.deepEqual(percentages("search", 2), [25, 25, 25, 25]);
  for (const [index, { basis }] of protocols.fourier.inputs.entries()) {
    almost(
      evaluate("fourier", 0, index),
      [0, 1, 2, 3].map((j) => [
        0.5 * Math.cos((Math.PI * basis * j) / 2),
        0.5 * Math.sin((Math.PI * basis * j) / 2),
      ]),
    );
    assert.equal(percentages("fourier", 1, index)[basis], 100);
  }
});

test(
  "Qiskit reproduces every prepared state and experiment variant including its global phase",
  { skip: !process.env.QISKIT_PYTHON },
  () => {
    const records = [];
    for (const [id, protocol] of Object.entries(protocols)) {
      for (const input of protocol.inputs) {
        for (const ops of [
          [],
          ...protocol.options.map((option) => option.ops),
        ]) {
          const circuit = compileInput(input, ops);
          records.push([id, circuit, simulate(circuit)]);
        }
      }
    }
    const result = spawnSync(
      process.env.QISKIT_PYTHON,
      [
        "-c",
        `
import json
import sys
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

for topic, spec, expected in json.load(sys.stdin):
    circuit = QuantumCircuit(spec["width"])
    for gate, *args in spec["ops"]:
        getattr(circuit, gate)(*args)
    actual = Statevector.from_instruction(circuit).data
    assert len(expected) == len(actual)
    for pair, value in zip(expected, actual):
        assert abs(complex(*pair) - value) < 1e-12, (topic, spec, value, pair)
`,
      ],
      { encoding: "utf8", input: JSON.stringify(records) },
    );
    assert.equal(result.status, 0, result.stderr);
  },
);
