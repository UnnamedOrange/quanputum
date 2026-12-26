import assert from "node:assert/strict";
import test from "node:test";
import { assess } from "../src/problems/judge.ts";
import { state } from "../src/problems/model.ts";
import { simulator } from "../src/quantum/device.ts";
import {
  exportArchive,
  mergeDrafts,
  parseArchive,
} from "../src/settings/archive.ts";

const circuit = { width: 1, ops: [["x", 0]] };
const example = state(1, circuit.ops);
const outcome = await assess(
  simulator,
  { allowed: ["x"], budget: 1 },
  example,
  circuit,
  "test",
  new AbortController().signal,
);
const accepted = {
  id: "test-1",
  problem: "flip",
  time: 1,
  source: "print('draft')",
  device: "Statevector",
  output: "",
  status: "accepted",
  cases: [{ example, status: "accepted", outcome, pythonMs: 12 }],
};
function backup() {
  return exportArchive({
    preferences: {
      language: "zh",
      theme: "system",
      fontSize: 16,
      wrap: true,
      labWidth: 4,
    },
    last: "flip",
    stars: ["flip"],
    solved: ["flip"],
    studies: ["readout", "flip"],
    drafts: [{ id: "lab", source: "while True: pass" }],
    submissions: [structuredClone(accepted)],
  });
}
test("archive round trip keeps every complex amplitude, draft and preference", () => {
  const data = backup();
  assert.deepEqual(
    parseArchive(JSON.stringify(data)),
    JSON.parse(JSON.stringify(data)),
  );
});
test("draft exports are stable across storage orders without reordering the source", () => {
  const drafts = [
    { id: "phase-flip", source: "qc.z(0)" },
    { id: "both-set", source: "qc.ccx(0, 1, 2)" },
    { id: "ghz3", source: "qc.h(0)" },
  ];
  const original = structuredClone(drafts);
  const first = exportArchive({ ...backup(), drafts });
  const second = exportArchive({ ...backup(), drafts: [...drafts].reverse() });
  assert.deepEqual(first.drafts, [original[1], original[2], original[0]]);
  assert.deepEqual(second.drafts, first.drafts);
  assert.deepEqual(drafts, original);
});
test("a pending case is interrupted only in the exported copy", () => {
  const original = {
    ...accepted,
    status: "running",
    cases: [...accepted.cases, { example, status: "queued" }],
  };
  const result = exportArchive({ ...backup(), submissions: [original] });
  assert.equal(original.status, "running");
  assert.equal(original.cases[1].status, "queued");
  const [item] = parseArchive(JSON.stringify(result)).submissions;
  assert.equal(item.status, "interrupted");
  assert.deepEqual(
    item.cases.map((c) => c.status),
    ["accepted", "interrupted"],
  );
});
test("localized diagnostics survive an export", () => {
  const data = backup();
  data.submissions = [
    {
      ...accepted,
      status: "timeout",
      cases: [
        { example, status: "timeout", error: { zh: "超时", en: "Timeout" } },
      ],
    },
  ];
  assert.deepEqual(
    parseArchive(JSON.stringify(data)),
    JSON.parse(JSON.stringify(data)),
  );
});
test("drafts merge by stable id and require explicit overwrite", () => {
  const current = [
    { id: "flip", source: "original" },
    { id: "old", source: "keep" },
  ];
  const next = [
    { id: "flip", source: "new" },
    { id: "plus", source: "start" },
    { id: "old", source: "keep" },
  ];
  assert.deepEqual(mergeDrafts(current, next, false), {
    changes: [next[1]],
    conflicts: [next[0]],
  });
  assert.deepEqual(mergeDrafts(current, next, true).changes, next.slice(0, 2));
  assert.deepEqual(mergeDrafts(next, next, true), {
    changes: [],
    conflicts: [],
  });
});
for (const [name, mutate] of Object.entries({
  "unsupported version": (d) => (d.version = 2),
  "invalid theme": (d) => (d.preferences.theme = "random"),
  "unknown preferences": (d) => (d.preferences.fontSize = 999),
  "foreign storage key": (d) => (d.drafts[0].id = "draft:config"),
  "oversized program": (d) => (d.drafts[0].source = "n".repeat(20001)),
  "duplicate draft": (d) => d.drafts.push(d.drafts[0]),
  "duplicate submission": (d) => d.submissions.push(d.submissions[0]),
  "unknown verdict": (d) => (d.submissions[0].status = "tested"),
  "active job": (d) => (d.submissions[0].status = "running"),
  "missing tests": (d) => (d.submissions[0].cases = []),
  "malformed amplitude": (d) =>
    (d.submissions[0].cases[0].outcome.expected = [
      [1, 0],
      [1, 0],
    ]),
  "bad qubit": (d) =>
    (d.submissions[0].cases[0].outcome.circuit.ops = [["x", 5]]),
  "missing output": (d) => delete d.submissions[0].cases[0].outcome,
  "invalid input": (d) => (d.submissions[0].cases[0].example.basis = -1),
  "mismatched verdict": (d) => (d.submissions[0].status = "wrong"),
}))
  test("reject " + name, () => {
    const data = backup();
    mutate(data);
    assert.throws(() => parseArchive(JSON.stringify(data)));
  });

test("missing gate diagnostics survive archive round trips and reject invalid gates", () => {
  const data = backup();
  const submission = data.submissions[0];
  submission.status = "wrong";
  const c = submission.cases[0];
  c.status = "wrong";
  c.outcome.reason = { kind: "required", name: "id" };
  const roundTrip = parseArchive(JSON.stringify(data));
  assert.deepEqual(
    roundTrip.submissions[0].cases[0].outcome.reason,
    c.outcome.reason,
  );
  c.outcome.reason.name = "invalid";
  assert.throws(() => parseArchive(JSON.stringify(data)));
});

test("experiment progress is a list of distinct, valid keys", () => {
  for (const studies of [null, "phase", ["a", "a"], ["bad/key"], [1], [{}]]) {
    assert.throws(() => parseArchive(JSON.stringify({ ...backup(), studies })));
  }
});

test("lab copies keep their original program and register width together", () => {
  const draft = {
    id: "lab-wires",
    source: "qc.x(1)",
    lab: { initial: "qc.x(2)", width: 3 },
  };
  const parse = (data) =>
    parseArchive(JSON.stringify({ ...backup(), drafts: [data] }));
  assert.deepEqual(parse(draft).drafts, [draft]);
  for (const invalid of [
    { ...draft, id: "first-gate" },
    { ...draft, lab: undefined },
    { ...draft, lab: null },
    { ...draft, lab: { initial: 4, width: 3 } },
    ...[0, -1, 1.5, 1000, "3"].map((width) => ({
      ...draft,
      lab: { ...draft.lab, width },
    })),
  ])
    assert.throws(() => parse(invalid));
  for (const lab of [
    { ...draft.lab, width: 2 },
    { ...draft.lab, initial: "qc.x(0)" },
  ]) {
    const other = { ...draft, lab };
    assert.deepEqual(mergeDrafts([draft], [other], false), {
      conflicts: [other],
      changes: [],
    });
    assert.deepEqual(mergeDrafts([draft], [other], true), {
      conflicts: [other],
      changes: [other],
    });
  }
});
