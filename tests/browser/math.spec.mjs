import { expect, test } from "@playwright/test";
import { bank } from "../bank.mjs";

test("both languages typeset locally and display equations fit narrow screens", async ({
  page,
  baseURL,
}) => {
  const external = [];
  const origin = new URL(baseURL).origin;
  page.on("request", (r) => {
    if (r.url().startsWith("http") && new URL(r.url()).origin !== origin)
      external.push(r.url());
  });
  const lines = [];
  for (const problem of bank) {
    for (const copy of [problem, problem.en]) {
      const parts = [
        copy.task,
        ...Object.values(copy.concept),
        copy.check.question,
        copy.check.answer,
        ...copy.hints,
        ...copy.explanation,
      ];
      if (problem.equation) parts.push("$$" + problem.equation + "$$");
      for (const part of parts) lines.push({ id: problem.id, part });
    }
  }
  lines.push({
    id: "macros",
    part: String.raw`$\newcommand{\testket}[1]{\ket{#1}}\testket{10}$ $\dv{x}{t}$ $\ce{H2O}$ $\require{bbm}\mathbbm{1}$`,
  });
  await page.goto("#/docs");
  await expect(page.locator(".equation svg").first()).toBeVisible();
  const result = await page.evaluate(async (pieces) => {
    const block = document.createElement("div");
    // Content width of a 320px viewport after the scrollbar, gutters and panel padding.
    block.style.cssText = "width:248px;font-size:14px";
    for (const { id, part } of pieces) {
      const entry = document.createElement("p");
      entry.className = part.startsWith("$$") ? "equation formula" : "formula";
      entry.dataset.id = id;
      entry.textContent = part;
      block.append(entry);
    }
    document.body.append(block);
    const math = window.MathJax;
    await math.typesetPromise([block]);
    const problems = [];
    for (const child of block.children) {
      const error = child.querySelector(
        '[data-mjx-error],[data-mml-node="merror"],[fill="red"]',
      );
      if (error || child.textContent.includes("$"))
        problems.push(child.dataset.id);
      const display = child.querySelector('mjx-container[display="true"]');
      if (display && display.scrollWidth > display.clientWidth)
        problems.push(child.dataset.id + " overflows");
    }
    const total = block.querySelectorAll("mjx-container").length;
    math.typesetClear([block]);
    block.remove();
    return { total, problems };
  }, lines);
  expect(result.problems).toEqual([]);
  expect(result.total).toBeGreaterThan(0);
  expect(external).toEqual([]);
});
