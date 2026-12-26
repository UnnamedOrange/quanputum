import assert from "node:assert/strict";
import test from "node:test";
import { evaluate } from "../src/problems/judge.ts";
import {
  catalog,
  gateLesson,
  state,
  transform,
} from "../src/problems/model.ts";
import { simulator } from "../src/quantum/device.ts";

const p = {
  cases: transform(1, [["x", 0]]),
  allowed: ["x", "y", "z"],
  budget: 2,
};
const judge = async (...ops) =>
  (
    await evaluate(
      simulator,
      p,
      [{ width: 1, ops }],
      new AbortController().signal,
    )
  ).map((x) => x.reason?.kind);
test("accept global phase but reject basis-dependent phase", async () => {
  assert.deepEqual(await judge(["x", 0]), [undefined, undefined, undefined]);
  assert.deepEqual(await judge(["y", 0], ["z", 0]), [
    undefined,
    undefined,
    undefined,
  ]);
  assert.deepEqual(await judge(["y", 0]), [undefined, undefined, "state"]);
});
test("enforce the gate set and gate count even for equivalent circuits", async () => {
  assert.equal((await judge(["rx", Math.PI, 0]))[0], "gate");
  assert.equal((await judge(["x", 0], ["x", 0], ["x", 0]))[0], "budget");
});
test("enforce directed coupling", async () => {
  const cases = transform(2, [["cx", 1, 0]]);
  const result = await evaluate(
    simulator,
    { cases, allowed: ["cx"], connections: [["cx", 0, 1]], budget: 1 },
    [{ width: 2, ops: [["cx", 1, 0]] }],
    new AbortController().signal,
  );
  assert.equal(result[0].reason.kind, "connection");
});

const content = {
  title: "a",
  task: "b",
  concept: {
    question: "Why?",
    context: "context",
    idea: "idea",
    experiment: "experiment",
  },
  goal: "goal",
  check: { question: "q", answer: "a" },
  hints: ["a", "b"],
  explanation: ["b", "c"],
  tags: ["c"],
};
const item = {
  ...p,
  id: "example",
  chapter: "first-circuit",
  order: 1,
  ...content,
  en: content,
  level: "简单",
  solution: "qc.x(0)",
};

test("require each teaching step in both languages", () => {
  for (const field of Object.keys(content.concept)) {
    const concept = { ...content.concept, [field]: "  " };
    assert.throws(() => catalog([{ ...item, concept }]), /题目配置不完整/);
    assert.throws(
      () => catalog([{ ...item, en: { ...content, concept } }]),
      /题目配置不完整/,
    );
  }
});

test("interference walkthroughs require a prepared plus or minus input and H", () => {
  const walkthrough = {
    ...item,
    allowed: ["x", "h"],
    cases: [state(1, [["h", 0]], 0, [["h", 0]], "|+⟩")],
    walkthrough: "interference",
  };
  assert.equal(catalog([walkthrough]).length, 1);
  for (const override of [
    { cases: transform(1, []) },
    { cases: [state(2, [], 0, [["h", 0]])] },
    { cases: [state(1, [], 0, [["x", 0]])] },
    { allowed: ["x"] },
    gateLesson(["h", 0]),
  ])
    assert.throws(() => catalog([{ ...walkthrough, ...override }]), /干涉演示/);
});

test("reject duplicate keys and incomplete translations", () => {
  assert.equal(catalog([item]).length, 1);
  const single = { ...item, ...gateLesson(["x", 0]) };
  assert.deepEqual(catalog([single]), [single]);
  assert.throws(() => catalog([{ ...single, introduces: ["h", 0] }]));
  assert.throws(() => catalog([{ ...single, ...gateLesson(["x", 1]) }]));
  assert.throws(() => catalog([{ ...single, allowed: ["x", "y"] }]));
  assert.throws(() => catalog([{ ...single, budget: 2 }]));
  assert.throws(() => catalog([single, { ...single, id: "copy", order: 2 }]));
  assert.throws(() => catalog([{ ...item, chapter: "missing" }]));
  assert.throws(() =>
    catalog([{ ...item, en: { ...content, check: undefined } }]),
  );
  assert.throws(() => catalog([{ ...item, review: item.id }]));
  const next = { ...item, id: "next", order: 2, review: item.id };
  assert.throws(() => catalog([next]));
  assert.throws(() => catalog([{ ...item, review: next.id }, next]));
  assert.deepEqual(catalog([next, item]), [item, next]);
  assert.throws(() => catalog([{ ...item, en: { ...content, hints: [] } }]));
  assert.throws(() => catalog([item, { ...item, order: 2 }]));
  assert.throws(() => catalog([item, { ...item, id: "another" }]));
});

test("input preparation never counts against the submitted circuit limit", async () => {
  const ops = Array.from({ length: 512 }, () => ["x", 0]);
  assert.deepEqual(await judge(...ops), ["budget", "budget", "budget"]);
  await assert.rejects(judge(...ops, ["x", 0]));
});

test("an identity lesson needs one explicit gate even when an empty circuit has unit fidelity", async () => {
  const lesson = {
    cases: transform(1, []),
    allowed: ["id"],
    introduces: ["id", 0],
    budget: 1,
  };
  const check = (...ops) =>
    evaluate(
      simulator,
      lesson,
      [{ width: 1, ops }],
      new AbortController().signal,
    );
  for (const { reason, score } of await check()) {
    assert.deepEqual(reason, { kind: "required", name: "id" });
    assert.ok(Math.abs(1 - score) < 1e-12);
  }
  assert.ok((await check(["id", 0])).every((c) => !c.reason));
  assert.equal((await check(["id", 0], ["id", 0]))[0].reason.kind, "budget");
  assert.equal((await check(["x", 0]))[0].reason.kind, "gate");
});
