import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { gates } from "../src/quantum/gates.ts";
import { simulate } from "../src/quantum/simulator.ts";

test(
  "compare every gate with Qiskit on a complete three-qubit input basis",
  { skip: !process.env.QISKIT_PYTHON },
  () => {
    const records = [];
    for (const [name, [angles, wires]] of Object.entries(gates)) {
      const gate = [
        name,
        ...[0.23, -1.45, 3.22].slice(0, angles),
        ...[1, 2, 0].slice(0, wires),
      ];
      const ops = [["ry", 1.123, 0], ["rx", -0.65, 1], ["h", 2], gate];
      for (let basis = 0; basis < 8; basis++) {
        records.push([basis, ops, simulate({ width: 3, ops }, basis)]);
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

for basis, ops, values in json.load(sys.stdin):
    circuit = QuantumCircuit(3)
    for gate, *args in ops:
        getattr(circuit, gate)(*args)
    state = Statevector.from_int(basis, 8).evolve(circuit)
    errors = [abs(x - complex(*pair)) for x, pair in zip(state.data, values)]
    assert max(errors) < 1e-12, (basis, ops)
`,
      ],
      { encoding: "utf8", input: JSON.stringify(records) },
    );
    assert.equal(result.status, 0, result.stderr);
  },
);
