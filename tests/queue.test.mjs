import assert from "node:assert/strict";
import test from "node:test";
import { state, transform } from "../src/problems/model.ts";
import { simulator } from "../src/quantum/device.ts";
import {
  SubmissionQueue,
  active,
  interrupt,
  passed,
} from "../src/submissions/queue.ts";

const problem = {
  id: "flip",
  allowed: ["x", "y"],
  budget: 1,
  cases: transform(1, [["x", 0]]),
};
const ok = async (name, width) => ({
  circuit: { width, ops: [[name, 0]] },
  output: "",
});

function setup(device = simulator) {
  const updates = [];
  const complete = new Map();
  const queue = new SubmissionQueue(device, (item) => {
    updates.push(item);
    if (!active(item.status)) complete.get(item.id)?.(item);
  });
  function waitFor(id) {
    const value = updates.find(
      (item) => item.id === id && !active(item.status),
    );
    return value ?? new Promise((resolve) => complete.set(id, resolve));
  }
  return { queue, updates, waitFor };
}

test("FIFO and immutable case snapshots", async () => {
  const { queue, updates, waitFor } = setup();
  const a = queue.enqueue(problem, "y", ok);
  const b = queue.enqueue(problem, "x", ok);
  const first = await waitFor(a),
    second = await waitFor(b);
  assert.deepEqual(
    first.cases.map((c) => c.status),
    ["accepted", "accepted", "wrong"],
  );
  assert.equal(first.cases[2].outcome.reason.kind, "state");
  assert.equal(passed(second), 3);
  assert.equal(
    updates.filter((x) => x.id === a && x.status === "running").length,
    6,
  );
  assert.ok(
    updates.indexOf(first) <
      updates.findIndex((x) => x.id === b && x.status === "running"),
  );
  assert.deepEqual(
    updates[0].cases.map((c) => c.status),
    ["queued", "queued", "queued"],
  );
});
test("device failure affects one input and does not stop subsequent cases", async () => {
  let issued = 0;
  const { queue, waitFor } = setup({
    ...simulator,
    execute(req, signal) {
      if (++issued === 2) throw Error("disconnected");
      return simulator.execute(req, signal);
    },
  });
  const entry = await waitFor(queue.enqueue(problem, "x", ok));
  assert.equal(issued, 3);
  assert.equal(entry.cases[1].error, "Error: disconnected");
  assert.equal(entry.status, "system-error");
  assert.equal(passed(entry), 2);
});
test("compile once per width, retaining all cases after a Python error", async () => {
  const { queue, waitFor } = setup();
  const widths = [];
  const job = { ...problem, cases: [...problem.cases, state(2, [["x", 0]])] };
  const entry = await waitFor(
    queue.enqueue(job, "x", async (name, n) => {
      widths.push(n);
      return n === 1
        ? { status: "error", error: "IndexError", line: 4, output: "" }
        : ok(name, n);
    }),
  );
  assert.deepEqual(widths, [1, 2]);
  assert.deepEqual(
    entry.cases.map((c) => c.status),
    ["error", "error", "error", "accepted"],
  );
  assert.equal(entry.cases[2].line, 4);
});
test("cancelling queued and active submissions never revives them", async () => {
  const { queue, waitFor, updates } = setup();
  const first = queue.enqueue(
    problem,
    "x",
    (_, n, signal) =>
      new Promise((_, reject) =>
        signal.addEventListener("abort", () => reject(signal.reason)),
      ),
  );
  const second = queue.enqueue(problem, "x", ok);
  const last = queue.enqueue(problem, "x", ok);
  queue.cancel(second);
  queue.cancel(first);
  assert.equal((await waitFor(last)).status, "accepted");
  for (const id of [first, second]) {
    assert.ok((await waitFor(id)).cases.every((c) => c.status === "cancelled"));
    assert.equal(
      updates.filter((r) => r.id === id && !active(r.status)).length,
      1,
    );
  }
});
test("interruption keeps completed results intact", async () => {
  const { queue, updates, waitFor } = setup();
  await waitFor(queue.enqueue(problem, "x", ok));
  const entry = interrupt(
    updates.find((r) => passed(r) === 1),
    "interrupted",
  );
  assert.deepEqual(
    entry.cases.map((c) => c.status),
    ["accepted", "interrupted", "interrupted"],
  );
  assert.equal(entry.cases[0].outcome.score, 1);
});
for (const status of [
  "compile-error",
  "timeout",
  "output-limit",
  "error",
  "system-error",
]) {
  test(
    "preserve " + status + " across all matching cases and continue the queue",
    async () => {
      const { queue, waitFor } = setup();
      const mixed = {
        ...problem,
        cases: [state(2, [["x", 0]]), ...problem.cases],
      };
      const first = queue.enqueue(mixed, "x", async (name, n) =>
        n === 1
          ? { status, error: "detail", line: 8, output: "debug" }
          : ok(name, n),
      );
      const next = queue.enqueue(problem, "x", ok);
      const record = await waitFor(first);
      assert.equal(record.status, status);
      assert.deepEqual(
        record.cases.map((c) => c.status),
        ["accepted", status, status, status],
      );
      assert.equal(record.cases[1].line, 8);
      assert.equal(record.output, "[n=1]\ndebug\n");
      assert.equal((await waitFor(next)).status, "accepted");
    },
  );
}
test("the first failing test determines the verdict without masking later errors", async () => {
  const { queue, waitFor } = setup();
  const record = await waitFor(
    queue.enqueue(
      { ...problem, cases: [...problem.cases, state(2, [["x", 0]])] },
      "y",
      async (name, n) =>
        n === 2
          ? { status: "timeout", error: "timeout", output: "" }
          : ok(name, n),
    ),
  );
  assert.equal(record.status, "wrong");
  assert.deepEqual(
    record.cases.map((c) => c.status),
    ["accepted", "accepted", "wrong", "timeout"],
  );
});
