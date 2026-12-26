import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import { test } from "node:test";
import { resolveRoute } from "../src/routes.ts";

const directory = new URL("../src/changelog/entries/", import.meta.url);
const entries = (await readdir(directory)).filter((name) =>
  name.endsWith(".ts"),
);

test("the changelog has dated entries", () => {
  assert.ok(entries.length);
});

for (const file of entries) {
  test(`changelog · ${file}`, async () => {
    const date = file.slice(0, -3);
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(date).toISOString().slice(0, 10), date);
    const { default: changes } = await import(new URL(file, directory).href);
    assert.ok(changes.length);
    for (const { href } of changes) {
      if (href !== undefined) assert.ok(resolveRoute(href), href);
    }
    for (const lang of ["zh", "en"]) {
      const titles = new Set();
      for (const change of changes) {
        const { title, description } = change[lang];
        assert.ok(title.trim() && description.trim());
        assert.ok(!titles.has(title), title);
        titles.add(title);
      }
    }
  });
}
