import assert from "node:assert/strict";
import test from "node:test";
import { program } from "../src/problems/model.ts";
import { run } from "./python.mjs";

test("show actionable Python diagnostics", () => {
  for (const line of [
    "qc.h(n)",
    "qc.unknown(0)",
    "qc.cx(0,0)",
    "qc.rz(float('nan'),0)",
    "qc.x([0]*513)",
    "qc.measure_all()",
    "qc.x(",
  ]) {
    const result = run(program(line), [2]);
    assert.ok(result.error, line);
    assert.equal(result.line, 7, line);
  }
});
test("classify Python failures and keep platform diagnostics bilingual", () => {
  const compile = run(program("qc.x("), [2]);
  assert.equal(compile.status, "compile-error");
  assert.equal(compile.line, 7);
  const exception = run(program("1 / 0"), [2]);
  assert.equal(exception.status, "error");
  assert.match(exception.error, /ZeroDivisionError/);
  const output = run(program("print('x' * 8193)"), [2]);
  assert.equal(output.status, "output-limit");
  assert.match(output.error.zh, /字符/);
  assert.match(output.error.en, /characters/);
  const gate = run(program("qc.h(n)"), [2]);
  assert.match(gate.error.zh, /索引/);
  assert.match(gate.error.en, /index/);
});
