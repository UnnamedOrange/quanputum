import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { credits } from "../build/credits.ts";

test("distribution includes the project license and each packaged dependency notice", () => {
  const files = new Map();
  credits().generateBundle.call({
    emitFile({ fileName, source }) {
      files.set(fileName, source);
    },
  });
  const read = (name) =>
    readFileSync(name, "utf8").replaceAll("\r\n", "\n").trim();
  assert.equal(files.get("LICENSE.txt").trim(), read("LICENSE"));
  const { packages } = JSON.parse(read("package-lock.json"));
  const notices = files.get("THIRD-PARTY-NOTICES.txt");
  for (const [dir, info] of Object.entries(packages)) {
    if (!dir || info.devOptional || (info.dev && dir !== "node_modules/vite"))
      continue;
    const name = dir.split("node_modules/").at(-1);
    const license = read(`licenses/npm/${name}@${info.version}.txt`);
    assert.ok(license.includes(name + " " + info.version), name);
    assert.ok(notices.includes(license), name);
  }
});
