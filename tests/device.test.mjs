import assert from "node:assert/strict";
import test from "node:test";
import { execute, simulator } from "../src/quantum/device.ts";
const circuit = { width: 2, ops: [["x", 0]] };
const state = { kind: "statevector" };
const counts = { kind: "counts", shots: 64 };
const run = (
  readout,
  device = simulator,
  signal = new AbortController().signal,
) => execute(device, { id: "case-1", circuit, readout }, signal);
test("count readout uses the q0 least-significant convention", async () => {
  assert.deepEqual((await run(counts)).counts, [0, 64, 0, 0]);
});
test("reject an unsupported measurement before dispatch", async () => {
  let calls = 0;
  const mock = {
    capabilities: { ...simulator.capabilities, statevector: false },
    execute() {
      calls++;
    },
  };
  await assert.rejects(run(state, mock), /requires exact/);
  await assert.rejects(run({ ...counts, shots: 0 }, mock));
  assert.equal(calls, 0);
});
test("cancel before and during device execution", async () => {
  const controller = new AbortController();
  await assert.rejects(
    run(
      state,
      {
        ...simulator,
        execute(req, signal) {
          assert.equal(signal, controller.signal);
          controller.abort();
          return simulator.execute(req, signal);
        },
      },
      controller.signal,
    ),
    { name: "AbortError" },
  );
  await assert.rejects(run(counts, simulator, controller.signal), {
    name: "AbortError",
  });
});
test("reject invalid counts, wrong readout kind, wrong dimension and non-finite amplitudes", async () => {
  for (const [mode, value] of [
    [counts, { kind: "counts", counts: [0, 63, 0, 0] }],
    [state, { kind: "counts", counts: [0, 64, 0, 0] }],
    [state, { kind: "statevector", state: [[1, 0]] }],
    [
      state,
      {
        kind: "statevector",
        state: [
          [NaN, 0],
          [1, 0],
          [0, 0],
          [0, 0],
        ],
      },
    ],
  ]) {
    await assert.rejects(
      run(mode, { ...simulator, execute: async () => value }),
    );
  }
});
