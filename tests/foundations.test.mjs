import assert from "node:assert/strict";
import test from "node:test";
import {
  nextStep,
  pendingStudy,
  studiesFor,
  studyNumber,
} from "../src/learning/path.ts";
import {
  equator,
  meridian,
  pairState,
  rotated,
} from "../src/learning/preparations.ts";
import { principles } from "../src/learning/principles.ts";
import { topics } from "../src/learning/topics.ts";
import { chapters } from "../src/problems/course.ts";
import { bloch } from "../src/quantum/bloch.ts";
import { average, chances } from "../src/quantum/ensemble.ts";
import { probability, simulate } from "../src/quantum/simulator.ts";
import { bank } from "./bank.mjs";

test("each experiment introduces a related exercise in course order", () => {
  assert.deepEqual(
    Object.keys(principles).sort(),
    topics.map((t) => t.id).sort(),
  );
  let last = -1;
  for (const topic of topics) {
    const index = bank.findIndex((p) => p.id === topic.exercise);
    assert.ok(index >= 0 && index >= last);
    last = index;
    const { question, tryIt, observation, reasoning, equation } =
      principles[topic.id];
    for (const pair of [topic.title, question, tryIt, observation, reasoning]) {
      assert.equal(pair.length, 2);
      assert.ok(pair[0].trim() && pair[1].trim());
    }
    if (["readout", "flip", "balance", "contrast"].includes(topic.id))
      assert.equal(equation, undefined);
    else assert.ok(equation);
    const { check } = principles[topic.id];
    assert.ok(
      Number.isInteger(check.answer) &&
        check.answer >= 0 &&
        check.answer < check.options.length,
    );
    for (const pair of [
      check.question,
      ...(check.given ? [check.given] : []),
      ...check.options,
      check.explanation,
    ]) {
      assert.equal(pair.length, 2);
      assert.ok(pair.every((str) => str.trim()));
    }
    for (const lang of [0, 1]) {
      const choices = check.options.map((o) => o[lang]);
      assert.ok(choices.length >= 2);
      assert.equal(choices.length, new Set(choices).size);
    }
    const { derivation } = principles[topic.id];
    if (derivation) {
      for (const pair of [derivation.question, derivation.text]) {
        assert.ok(pair[0]?.trim() && pair[1]?.trim());
      }
      assert.ok(derivation.equation);
    }
  }
});
test("dragging the probability dial changes both amplitude and arrow height", () => {
  for (let percent = 0; percent <= 100; percent++) {
    const p = percent / 100,
      psi = meridian(p);
    assert.ok(Math.abs(probability(psi[1]) - p) < 1e-10);
    assert.ok(Math.abs(bloch(psi)[2] - (1 - 2 * p)) < 1e-10);
    assert.ok(psi[0][0] >= 0 && psi[1][0] >= 0);
    for (const sign of [1, -1]) {
      const column = meridian(p, sign);
      const [x, y, z] = bloch(column);
      const theta = sign * 2 * Math.asin(Math.sqrt(p));
      const readX = simulate({
        width: 1,
        ops: [
          ["ry", theta, 0],
          ["h", 0],
        ],
      });
      assert.ok(Math.abs(x - 2 * sign * Math.sqrt(p * (1 - p))) < 1e-10);
      assert.ok(Math.abs((1 + x) / 2 - probability(readX[0])) < 1e-10);
      assert.ok(Math.abs(y) < 1e-10);
      assert.ok(Math.abs(x * x + z * z - 1) < 1e-10);
      assert.ok(Math.abs(z - (1 - 2 * p)) < 1e-10);
    }
  }
  assert.throws(() => meridian(-0.01));
});

test("independent measurements of X, Y and Z reproduce the prepared equatorial direction", () => {
  for (let d = 0; d <= 360; d++) {
    const phi = (d * Math.PI) / 180;
    for (const [axis, component] of [
      ["x", Math.cos(phi)],
      ["y", Math.sin(phi)],
      ["z", 0],
    ]) {
      const state = equator(phi, axis);
      assert.ok(
        Math.abs(2 * probability(state[0]) - 1 - component) < 1e-10,
        axis,
      );
    }
  }
});
test("local arrows cannot distinguish the Bell pair from its dephased mixture, but joint measurements can", () => {
  const frequencies = (preparation, h) =>
    chances(pairState(preparation, h)).map((p) => Math.round(100 * p));
  assert.deepEqual(frequencies("independent", false), [25, 25, 25, 25]);
  assert.deepEqual(frequencies("independent", true), [100, 0, 0, 0]);
  assert.deepEqual(frequencies("bell", false), [50, 0, 0, 50]);
  assert.deepEqual(frequencies("discarded", false), [50, 0, 0, 50]);
  assert.deepEqual(frequencies("bell", true), [50, 0, 0, 50]);
  assert.deepEqual(frequencies("discarded", true), [25, 25, 25, 25]);
  for (const h of [false, true])
    for (const wire of [0, 1])
      for (const kind of ["bell", "discarded"])
        assert.ok(Math.hypot(...average(pairState(kind, h), wire)) < 1e-10);
});

test("every chapter starts with an experiment leading to its own first exercise", () => {
  assert.equal(new Set(topics.map((topic) => topic.id)).size, topics.length);
  for (const chapter of chapters) {
    const first = bank.find((p) => p.chapter === chapter.id);
    assert.ok(first);
    const group = studiesFor(first.id);
    assert.ok(group.length, chapter.id);
  }
  const completed = new Set();
  for (const [i, topic] of topics.entries()) {
    assert.equal(studyNumber(topic), String(i + 1).padStart(2, "0"));
    const { index, group, previous, next } = nextStep(topic);
    assert.equal(group[index], topic);
    assert.equal(
      previous,
      topics[i - 1]?.exercise === topic.exercise ? topics[i - 1] : undefined,
    );
    assert.equal(
      next,
      topics[i + 1]?.exercise === topic.exercise ? topics[i + 1] : undefined,
    );
    assert.equal(pendingStudy(topic.exercise, completed), topic);
    completed.add(topic.id);
    assert.equal(pendingStudy(topic.exercise, completed), next);
  }
  assert.equal(pendingStudy("hold-state", new Set()), undefined);
});

test("a turn from the north pole gives the chosen bias and the expected spinor", () => {
  for (let degree = 0; degree <= 360; degree++) {
    const { state, op } = rotated(degree),
      rad = (degree * Math.PI) / 180;
    assert.deepEqual(op, ["ry", rad, 0]);
    assert.ok(Math.abs(state[0][0] - Math.cos(rad / 2)) < 1e-12);
    assert.ok(Math.abs(state[1][0] - Math.sin(rad / 2)) < 1e-12);
    assert.ok(
      Math.abs(probability(state[1]) - (1 - Math.cos(rad)) / 2) < 1e-12,
    );
  }
});
