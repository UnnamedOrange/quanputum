import assert from "node:assert/strict";
import test from "node:test";
import { phases, verdict } from "../src/submissions/verdict.ts";

test("verdict codes are distinct and stay the same across languages", () => {
  const codes = new Set();
  for (const phase of phases) {
    const zh = verdict(phase, (label) => label);
    const en = verdict(phase, (_, label) => label);
    assert.ok(zh.label && en.label);
    assert.equal(zh.code, en.code);
    assert.equal(zh.tone, en.tone);
    assert.ok(!codes.has(zh.code), zh.code);
    codes.add(zh.code);
  }
  for (const [phase, code] of [
    ["accepted", "AC"],
    ["wrong", "WA"],
    ["timeout", "TLE"],
  ]) {
    assert.equal(verdict(phase, (label) => label).code, code);
  }
});
