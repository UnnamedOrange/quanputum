import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { chapters, stages } from "../src/problems/course.ts";
import { compileInput, evaluate } from "../src/problems/judge.ts";
import {
  catalog,
  explorationInputs,
  nextLesson,
  program,
  summarize,
  transform,
  widthsOf,
} from "../src/problems/model.ts";
import { bloch, density } from "../src/quantum/bloch.ts";
import { simulateCompiled, simulator } from "../src/quantum/device.ts";
import { gates } from "../src/quantum/gates.ts";
import { bank } from "./bank.mjs";
import { run } from "./python.mjs";

test("the curriculum introduces each gate before it becomes available", () => {
  const known = new Set();
  const units = new Set(chapters.map((c) => c.id));
  assert.equal(units.size, chapters.length);
  for (const stage of stages) {
    assert.ok(stage.title && stage.en && stage.chapters.length);
    for (const c of stage.chapters) {
      assert.ok(c.title && c.en.title && c.topic && c.en.topic, c.id);
      assert.match(c.topic, /？$/, c.id);
      assert.match(c.en.topic, /\?$/, c.id);
      const exercises = bank.filter((p) => p.chapter === c.id);
      assert.ok(exercises.length, c.id);
      assert.equal(exercises[0].level, "简单", c.id);
    }
  }
  for (const p of bank) {
    if (p.introduces) {
      const [gate] = p.introduces;
      assert.ok(!known.has(gate), p.id);
      assert.ok(p.cases.length >= 2, p.id);
      assert.ok(p.equation, p.id);
      known.add(gate);
    }
    for (const g of p.allowed)
      assert.ok(known.has(g), p.id + " uses " + g + " before its lesson");
    if (p !== bank[0]) assert.ok(p.review, p.id);
    assert.equal(
      new Set(p.cases.map((c) => c.width + "." + c.name)).size,
      p.cases.length,
      p.id,
    );
    for (const copy of [p, p.en]) {
      assert.notEqual(copy.check.question, copy.check.answer, p.id);
      const concepts = Object.values(copy.concept);
      assert.match(copy.concept.question, /[？?]$/, p.id);
      assert.notEqual(copy.concept.question, copy.check.question, p.id);
      assert.ok(!concepts.includes(copy.task), p.id);
      assert.equal(new Set(concepts).size, concepts.length, p.id);
      assert.equal(new Set(copy.hints).size, copy.hints.length, p.id);
      assert.equal(
        new Set(copy.explanation).size,
        copy.explanation.length,
        p.id,
      );
      for (const s of [
        copy.task,
        ...concepts,
        copy.check.question,
        copy.check.answer,
        ...copy.hints,
        ...copy.explanation,
      ])
        assert.equal(s.split("`").length % 2, 1, p.id);
    }
  }
  assert.deepEqual(known, new Set(Object.keys(gates)));
});

// Changing the wire labels can preserve a symmetric gate. A full turn can
// also be a global phase on one qubit but a relative phase under control.
function* alternatives([gate, ...args], width) {
  const [count] = gates[gate];
  const angles = args.slice(0, count);
  const wires = args.slice(count);
  for (let i = 0; i < count; i++) {
    for (const delta of [Math.PI / 2, 2 * Math.PI]) {
      const changed = angles.with(i, angles[i] + delta);
      yield [gate, ...changed, ...wires];
    }
  }
  for (let a = 0; a < width; a++) {
    for (let b = a + 1; b < width; b++) {
      const swapped = wires.map((q) => (q === a ? b : q === b ? a : q));
      yield [gate, ...angles, ...swapped];
    }
  }
}

test("single-gate inputs distinguish angle and wire errors up to global phase", async () => {
  const signal = new AbortController().signal;
  for (const p of bank) {
    if (!p.introduces) continue;
    for (const width of widthsOf(p)) {
      const examples = p.cases.filter((c) => c.width === width);
      const complete = transform(width, [p.introduces]);
      for (const op of alternatives(p.introduces, width)) {
        const circuits = [{ width, ops: [op] }];
        const accepts = async (cases) => {
          const results = await evaluate(
            simulator,
            { ...p, cases },
            circuits,
            signal,
          );
          return results.every((r) => !r.reason);
        };
        assert.equal(
          await accepts(examples),
          await accepts(complete),
          p.id + " " + op,
        );
      }
    }
  }
});

test("inverse QFT in standard bit order also follows from conjugating the forward circuit", () => {
  const forward = bank.find((p) => p.id === "qft");
  const inverse = bank.find((p) => p.id === "inverse-qft");
  const [width] = widthsOf(inverse);
  const [circuit] = run(program(forward.solution), [width]).circuits;
  const conjugated = circuit.ops.map(([g, ...args]) => {
    if (g === "cp") return [g, -args[0], ...args.slice(1)];
    assert.ok(g === "h" || g === "swap");
    return [g, ...args];
  });
  for (const { basis, prepare, target, name } of inverse.cases) {
    const state = (ops) =>
      simulateCompiled({ width, ops: [...prepare, ...ops] }, basis);
    const expected = state(target);
    const actual = state(conjugated);
    for (const [i, [re, im]] of actual.entries()) {
      const [a, b] = expected[i];
      assert.ok(Math.hypot(re - a, im - b) < 1e-12, name + " at row " + i);
    }
  }
});

const records = [];
for (const problem of bank) {
  test(problem.id, async () => {
    const widths = widthsOf(problem);
    const source = program(problem.solution);
    const result = run(source, widths);
    assert.equal(result.error, undefined);
    if (problem.introduces)
      for (const circuit of result.circuits)
        assert.deepEqual(circuit.ops, [problem.introduces]);
    const cases = await evaluate(
      simulator,
      problem,
      result.circuits,
      new AbortController().signal,
    );
    for (const outcome of cases)
      assert.equal(outcome.reason, undefined, outcome.example.name);
    const initial = run(program(problem.starter), widths);
    assert.equal(initial.error, undefined);
    for (const c of initial.circuits)
      for (const [g] of c.ops)
        assert.ok(problem.allowed.includes(g), problem.id);
    assert.ok(
      (
        await evaluate(
          simulator,
          problem,
          initial.circuits,
          new AbortController().signal,
        )
      ).some((c) => c.reason),
    );
    records.push({
      source,
      cases: cases.map(({ example, actual }) => ({ example, actual })),
    });
  });
}

test(
  "compare reference solutions to official Qiskit",
  { skip: !process.env.QISKIT_PYTHON },
  () => {
    assert.equal(records.length, bank.length);
    const result = spawnSync(
      process.env.QISKIT_PYTHON,
      [
        "-c",
        `
import sys, json
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector
for p in json.load(sys.stdin):
    env = {}
    exec(p['source'], env)
    for case in p['cases']:
        c = case['example']
        n = c['width']
        qc = QuantumCircuit(n)
        for gate, *args in c['prepare']:
            getattr(qc, gate)(*args)
        qc.compose(env['solve'](n), inplace=True)
        state = Statevector.from_int(c['basis'], 2**n).evolve(qc)
        assert max(abs(x - complex(*y)) for x, y in zip(state.data, case['actual'])) < 1e-10, p['source']
`,
      ],
      { input: JSON.stringify(records), encoding: "utf8" },
    );
    assert.equal(result.status, 0, result.stderr);
  },
);

test("titles, tags and case labels remain readable in native controls", () => {
  for (const p of bank) {
    for (const label of [
      p.title,
      p.en.title,
      ...p.tags,
      ...p.en.tags,
      ...p.cases.map((c) => c.name),
    ])
      assert.doesNotMatch(label, /\$|\\[a-z]+/i, p.id);
  }
});

test("the course index contains no solutions, full cases or lesson text", () => {
  for (const entry of bank) {
    const item = summarize(entry);
    assert.equal(item.title, entry.title);
    assert.deepEqual(item.en.tags, entry.en.tags);
    assert.equal(item.en.goal, entry.en.goal);
    for (const key of [
      "solution",
      "starter",
      "cases",
      "task",
      "concept",
      "walkthrough",
      "explore",
      "hints",
      "explanation",
      "check",
    ]) {
      assert.equal(key in item, false);
      assert.equal(key in item.en, false);
    }
  }
});

test("recommendations skip solved lessons, wrap at the end and stop on completion", () => {
  const [a, b, c] = bank.map(summarize);
  const course = [a, b, c];
  assert.equal(nextLesson(course, []), a);
  assert.equal(nextLesson(course, [], b.id), b);
  assert.equal(nextLesson(course, [b.id], b.id), c);
  assert.equal(nextLesson(course, [b.id, c.id], c.id), a);
  assert.equal(nextLesson(course, [a.id], "missing"), b);
  assert.equal(nextLesson(course, [a.id, b.id, c.id]), undefined);
});

test("every lesson has a live activity with valid preparations and distinct controls", () => {
  const available = new Set();
  for (const problem of bank) {
    if (problem.introduces) available.add(problem.introduces[0]);
    const { id, explore, walkthrough, introduces, cases } = problem;
    assert.equal(
      [explore, walkthrough, introduces].filter(Boolean).length,
      1,
      id,
    );
    if (!explore) continue;
    const inputs = explorationInputs(explore, cases);
    const variants = new Set();
    for (const { ops } of explore.options) {
      const key = JSON.stringify(ops);
      assert.ok(!variants.has(key), id);
      variants.add(key);
      for (const [gate] of ops)
        assert.ok(
          available.has(gate),
          id + " introduces " + gate + " too early",
        );
      for (const input of inputs) {
        const output = simulateCompiled(compileInput(input, ops));
        const norm = output.reduce((p, [x, y]) => p + x * x + y * y, 0);
        assert.ok(Math.abs(1 - norm) < 1e-9, id);
      }
    }
  }
});
test(
  "compare experiment states and each local density matrix with Qiskit",
  { skip: !process.env.QISKIT_PYTHON },
  () => {
    const experiments = [];
    for (const { id, cases, explore, introduces, allowed } of bank) {
      const inputs = explore ? explorationInputs(explore, cases) : cases;
      const choices = explore
        ? explore.options.map(({ ops }) => ops)
        : introduces
          ? [[introduces]]
          : allowed.map((gate) => [[gate, 0]]);
      for (const input of inputs) {
        const { width, basis, prepare } = input;
        for (const ops of [[], ...choices]) {
          const column = simulateCompiled(compileInput(input, ops));
          const matrices = Array.from({ length: width }, (_, q) =>
            density(bloch(column, q)),
          );
          experiments.push([id, width, basis, prepare, ops, column, matrices]);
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
from qiskit.quantum_info import DensityMatrix, Statevector, partial_trace

for name, n, basis, preparation, ops, column, matrices in json.load(sys.stdin):
    circuit = QuantumCircuit(n)
    for gate, *args in preparation + ops:
        getattr(circuit, gate)(*args)
    state = Statevector.from_int(basis, 2**n).evolve(circuit)
    assert len(column) == len(state.data)
    assert len(matrices) == n
    errors = [abs(c - complex(*v)) for c, v in zip(state.data, column)]
    for wire, entries in enumerate(matrices):
        rest = [q for q in range(n) if q != wire]
        rho = partial_trace(state, rest) if rest else DensityMatrix(state)
        assert len(entries) == rho.data.size
        errors.extend(abs(c - complex(*v)) for c, v in zip(rho.data.flat, entries))
    assert max(errors) < 1e-10, (name, basis, ops, max(errors))
`,
      ],
      { input: JSON.stringify(experiments), encoding: "utf8" },
    );
    assert.equal(result.status, 0, result.stderr);
  },
);

test("explorations reject stale input names, incomplete labels and invalid gates", () => {
  const lesson = bank.find((p) => p.explore);
  const [input] = lesson.explore.inputs;
  const [option] = lesson.explore.options;
  for (const override of [
    { inputs: [] },
    { inputs: ["unknown"] },
    { inputs: [input, input] },
    { options: [] },
    { focus: ["", "note"] },
    { options: [{ ...option, label: ["test", " "] }] },
    { options: [option, option] },
    { options: [{ ...option, ops: [["x", 100]] }] },
  ]) {
    const copy = {
      ...lesson,
      review: undefined,
      explore: { ...lesson.explore, ...override },
    };
    assert.throws(() => catalog([copy]), /实验|索引/);
  }
});
test("the marked item becomes the unique surviving outcome for all four preparations", () => {
  const search = bank.find((p) => p.id === "search-two");
  const diffusion = search.explore.options.at(-1).ops;
  for (const [i, example] of explorationInputs(
    search.explore,
    search.cases,
  ).entries()) {
    const out = simulateCompiled(compileInput(example, diffusion));
    const [re, im] = out[i];
    assert.ok(Math.abs(re * re + im * im - 1) < 1e-10, example.name);
  }
});
