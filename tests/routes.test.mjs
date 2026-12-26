import assert from "node:assert/strict";
import test from "node:test";
import { detailPath, paths, resolveRoute } from "../src/routes.ts";

test("the bare site and the hash root share a route", () => {
  for (const hash of ["", "#", "#/"])
    assert.deepEqual(resolveRoute(hash), { section: paths.home });
});

test("every section has a distinct address and round-trips without an ID", () => {
  const sections = Object.values(paths);
  assert.equal(new Set(sections).size, sections.length);
  for (const section of sections) {
    assert.deepEqual(resolveRoute(section), { section });
    if (section !== paths.home)
      assert.deepEqual(resolveRoute(section + "/"), { section });
  }
});

test("unknown sections and extra segments never open an unrelated page", () => {
  for (const hash of [
    "#docs",
    "#//",
    "#/unknown",
    "#/docs//",
    "#/docs/extra",
    "#/constructor",
    "#/toString",
  ]) {
    assert.equal(resolveRoute(hash), undefined, hash);
  }
});

test("problem links carry the problem ID and select the library", () => {
  const hash = detailPath("problem", "inverse-qft");
  assert.equal(hash, "#/problem/inverse-qft");
  for (const path of [hash, hash + "/"])
    assert.deepEqual(resolveRoute(path), {
      section: paths.problems,
      id: "inverse-qft",
    });
  for (const invalid of [
    "#/problem",
    "#/problem/",
    "#/problem//flip",
    "#/problem/flip/extra",
    "#/problem/flip%2Fother",
    "#/constructor/flip",
  ])
    assert.equal(resolveRoute(invalid), undefined, invalid);
});

test("submission links preserve the full ID and select history", () => {
  const id = "A17c403b-45cc-40ec-b779-08b83e8106d4";
  const hash = detailPath("submission", id);
  assert.equal(hash, "#/submission/" + id);
  assert.deepEqual(resolveRoute(hash), { section: paths.history, id });
  for (const invalid of [
    "#/submission",
    "#/submission/",
    hash + "/extra",
    "#/history/" + id,
  ])
    assert.equal(resolveRoute(invalid), undefined, invalid);
});

test("guided experiments keep the lab active", () => {
  const route = detailPath("learn", "mixture");
  assert.equal(route, "#/learn/mixture");
  assert.deepEqual(resolveRoute(route), { section: paths.lab, id: "mixture" });
  assert.equal(resolveRoute("#/learn/mixture/extra"), undefined);
});

test("the guided experiment directory shares the lab navigation", () => {
  const url = detailPath("lab", "experiments");
  assert.equal(url, "#/lab/experiments");
  assert.deepEqual(resolveRoute(url), {
    section: paths.lab,
    id: "experiments",
  });
  assert.equal(resolveRoute(url + "/more"), undefined);
});
