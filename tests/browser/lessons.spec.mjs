import { expect, test } from "@playwright/test";
import { gates } from "../../src/quantum/gates.ts";
import { bank } from "../bank.mjs";
import { button, solve, submit } from "./helpers.mjs";

test("each gate in the guide links to its own lesson and is discoverable by name", async ({
  page,
}) => {
  await page.goto("#/docs");
  const links = page.locator(".guide tbody .gate-lesson");
  await expect(links).toHaveCount(Object.keys(gates).length);
  const urls = await links.evaluateAll((items) => items.map((a) => a.hash));
  expect(new Set(urls).size).toBe(urls.length);
  await page.getByRole("searchbox").fill("sxdg");
  await expect(links).toHaveCount(1);
  await links.click();
  await expect(page.locator(".gate-call code")).toContainText("qc.sxdg(");
  await page.goto("#/problems");
  await page.locator(".filters select").first().selectOption("gates");
  const results = page.locator(".listing tbody a");
  await expect(results).toHaveCount(urls.length);
  expect(
    (await results.evaluateAll((items) => items.map((a) => a.hash))).sort(),
  ).toEqual(urls.sort());
  await page.getByRole("searchbox").fill("X");
  await expect(results).toHaveCount(1);
  await expect(results).toHaveAttribute("href", "#/problem/first-gate");
  await button(page, "Switch to English").click();
  await expect(results).toHaveText(/X gate/);
  await page.getByRole("searchbox").fill("crz");
  await expect(results).toHaveCount(1);
  await expect(results).toHaveAttribute("href", "#/problem/controlled-rz");
});

test("gate exploration compares amplitudes and probabilities independently of the draft", async ({
  page,
}) => {
  await page.goto("#/problem/half-turn");
  const source = page.locator(".cm-content");
  await expect(source).toBeVisible();
  const original = await source.innerText();
  const demo = page.locator(".gate-demo");
  await expect(demo).toHaveAttribute("open", "");
  const row = demo.locator("tbody tr").last();
  await expect(row.locator("td").last().locator("small")).toHaveText("100%");
  const angle = demo.locator(".gate-angle input");
  await expect(angle).toHaveAttribute("aria-valuetext", "π");
  await angle.press("ArrowLeft");
  await expect(angle).toHaveAttribute("aria-valuetext", "11π/12");
  await expect(row.locator("td").last().locator("small")).toHaveText("98.3%");
  await button(page, "恢复题目角度").click();
  await expect(angle).toHaveAttribute("aria-valuetext", "π");
  await demo.getByRole("combobox").selectOption("1");
  await expect(
    demo.locator("tbody tr").first().locator("td").last().locator("small"),
  ).toHaveText("100%");
  await button(page, "Switch to English").click();
  await expect(demo.getByRole("combobox")).toHaveValue("1");
  expect(await source.innerText()).toBe(original);
  await expect(page.locator(".submission-title")).toHaveCount(0);
});

test("complex amplitudes leave both probability labels intact in narrow panels", async ({
  page,
}) => {
  await page.goto("#/problem/inverse-pair");
  const demo = page.locator(".explore");
  await button(demo, "H → T†").click();
  const info = demo.locator(".spin-info");
  await expect(info.locator(".column-vector dd").last()).toContainText("i");
  for (const width of [320, 345, 375, 480]) {
    await page.setViewportSize({ width, height: 800 });
    const fits = await info.evaluate((panel) => {
      const labels = panel.querySelectorAll(
        ".spin-probability .mono, .column-vector dd",
      );
      return (
        panel.scrollWidth <= panel.clientWidth + 1 &&
        Array.from(labels).every((el) => {
          const range = document.createRange();
          range.selectNodeContents(el);
          const rects = Array.from(range.getClientRects());
          return (
            rects.length > 0 &&
            rects.every((rect) => rect.top < rects[0].bottom)
          );
        })
      );
    });
    expect(fits, String(width)).toBe(true);
  }
});

test("controlled phase and multi-angle demonstrations fit a narrow screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 770 });
  await page.goto("#/problem/controlled-rz");
  await button(page, "Switch to English").click();
  await expect(page.locator(".gate-demo")).toHaveAttribute("open", "");
  const table = page.locator(".gate-comparison");
  await expect(table.locator("tbody tr")).toHaveCount(4);
  await expect(table.locator("td small")).toHaveText(Array(8).fill("25%"));
  await expect(
    table.locator("tbody tr").nth(1).locator("td").last(),
  ).toContainText("−");
  await expect(
    table.locator("tbody tr").last().locator("td").last(),
  ).toContainText("+");
  for (const id of ["general-u", "controlled-swap", "root-x"]) {
    await page.goto("#/problem/" + id);
    await expect(page.locator(".gate-demo summary")).toBeVisible();
    await expect(page.locator(".gate-demo")).toHaveAttribute("open", "");
    await expect(table).toBeVisible();
    expect(
      await table.evaluate(
        (node) => node.scrollWidth <= node.parentElement.clientWidth,
      ),
    ).toBe(true);
    expect(
      await page.evaluate(
        () => document.body.scrollWidth - document.body.clientWidth,
      ),
    ).toBe(0);
    if (id === "general-u")
      await expect(page.locator(".gate-angle input")).toHaveCount(3);
  }
});

test("the identity lesson detects an empty circuit and reveals one hint at a time", async ({
  page,
}) => {
  const index = bank.findIndex((p) => p.introduces?.[0] === "id");
  const lesson = bank[index],
    next = bank[index + 1];
  await page.goto("#/problem/" + lesson.id);
  const answer = page.locator(".self-check details p");
  await expect(answer).toBeHidden();
  await page.locator(".self-check summary").click();
  await expect(answer).toContainText(lesson.check.answer);
  await submit(page, "WA");
  await expect(page.locator(".console")).toContainText("请使用一次 ID 门");
  const feedback = page.locator("details.feedback");
  await feedback.locator("summary").click();
  await expect(feedback.locator(".review")).toHaveAttribute(
    "href",
    "#/problem/" + lesson.review,
  );
  await button(page, "提示").click();
  const hints = page.locator(".statement .clue");
  await expect(hints).toHaveCount(0);
  await page.locator(".task button.secondary").click();
  await expect(hints).toHaveCount(1);
  await page.locator(".task button.secondary").click();
  await expect(hints).toHaveCount(2);
  await solve(page);
  await expect(page.locator("a.feedback")).toHaveAttribute(
    "href",
    "#/problem/" + next.id,
  );
  await expect(page.locator(".feedback strong")).toContainText(next.title);
  await button(page, "Switch to English").click();
  await expect(page.locator(".feedback strong")).toContainText(next.en.title);
  await page.locator("a.feedback").click();
  await expect(page.locator(".statement h2")).toContainText(next.en.title);
});

test("inline kets stay intact when a line wraps", async ({ page }) => {
  await page.goto("#/problem/plus");
  const kets = page.locator(".statement > p .ket");
  await expect(kets).toHaveText(["|0⟩", "|+⟩", "|1⟩", "|−⟩"]);
  for (const width of [320, 365, 390]) {
    await page.setViewportSize({ width, height: 780 });
    expect(
      await kets.evaluateAll((items) =>
        items.every(
          (el) =>
            el.getClientRects().length === 1 &&
            el.getBoundingClientRect().right <=
              document.documentElement.clientWidth,
        ),
      ),
    ).toBe(true);
  }
  await button(page, "Switch to English").click();
  await expect(kets).toHaveText(["|0⟩", "|+⟩", "|1⟩", "|−⟩"]);
});

test("the task and constraints precede the guided and inline experiments", async ({
  page,
}) => {
  for (const width of [1380, 320]) {
    await page.setViewportSize({ width, height: 880 });
    await page.goto("#/problem/plus");
    await expect(page.locator(".statement > h3")).toHaveText("本题要求");
    const sections = page.locator(
      ".statement > p, .limits, .statement .study-links, .experiment, .concept .discovery",
    );
    await expect(sections).toHaveCount(5);
    const [task, constraints, links, instructions, demo] =
      await sections.evaluateAll((nodes) =>
        nodes.map((node) => node.getBoundingClientRect()),
      );
    expect(task.bottom).toBeLessThanOrEqual(constraints.top);
    expect(constraints.bottom).toBeLessThanOrEqual(links.top);
    expect(links.bottom).toBeLessThanOrEqual(instructions.top);
    expect(instructions.bottom).toBeLessThanOrEqual(demo.top);
  }
});

test("the prepared plus state interferes at the learner's first gate", async ({
  page,
}) => {
  const lesson = bank.find((p) => p.id === "return-zero");
  await page.goto("#/problem/" + lesson.id);
  const source = page.locator(".cm-content");
  await expect(source).toBeVisible();
  const draft = await source.innerText();
  const concept = page.locator(".concept");
  await expect(concept.getByRole("heading")).toHaveText(
    lesson.concept.question,
  );
  await expect(concept.locator(".derivation p")).toHaveText([
    lesson.concept.context,
    lesson.concept.idea,
  ]);
  await expect(page.locator(".experiment")).toContainText(
    lesson.concept.experiment,
  );
  const demo = page.locator(".interference");
  const amplitudes = demo.locator(".column-vector dd");
  const odds = demo.locator(".spin-probability b");
  await expect(amplitudes).toHaveText(["1/√2", "1/√2"]);
  await expect(odds).toHaveText(["50%", "50%"]);
  await expect(button(demo, "Z")).toHaveCount(0);
  for (const action of ["X", "不加门"]) {
    await button(demo, action).click();
    await expect(amplitudes).toHaveText(["1/√2", "1/√2"]);
    await expect(odds).toHaveText(["50%", "50%"]);
  }
  await button(demo, "H").press("Space");
  await expect(odds).toHaveText(["100%", "0%"]);
  await expect(demo.locator(".contributions")).toContainText("½ + ½ = 1");
  await expect(demo.locator(".contributions")).toContainText("½ − ½ = 0");
  await button(demo, "H × 1").click();
  await expect(odds).toHaveText(["50%", "50%"]);
  await expect(demo.locator(".spin-controls output")).toHaveText("180°");
  await button(demo, "H × 2").click();
  await expect(demo.locator(".spin-controls output")).toHaveText("360°");
  await button(demo, "一半次数").click();
  await expect(odds).toHaveText(["75%", "25%"]);
  await expect(demo.locator(".density-matrix span")).toHaveText([
    "0.75",
    "0",
    "0",
    "0.25",
  ]);
  await button(demo, "每次").click();
  await expect(odds).toHaveText(["50%", "50%"]);
  await expect(demo.locator(".state-length")).toContainText("0");
  await expect(demo.locator(".contributions")).toHaveCount(0);
  await button(demo, "不测").click();
  await button(demo, "1").click();
  await expect(odds).toHaveText(["0%", "100%"]);
  await button(demo, "测 100 次").click();
  await expect(demo.locator(".sample-counts")).toContainText("100 次都读到 1");
  expect(await source.innerText()).toEqual(draft);
  await expect(page.locator(".submission-title")).toHaveCount(0);
  await button(page, "解析").click();
  await button(page, "载入编辑器").click();
  await button(page, "运行").click();
  const trace = page.locator(".trace");
  await trace.getByRole("checkbox", { name: "显示零振幅" }).check();
  const probabilities = trace.locator("tbody td:last-child");
  await expect(probabilities).toHaveText(["100%", "0%"]);
  const local = trace.locator(".spin-probability b");
  await expect(local).toHaveText(["100%", "0%"]);
  await button(trace, "上一步").click();
  await expect(local).toHaveText(["50%", "50%"]);
  await expect(probabilities).toHaveText(["50%", "50%"]);
  await expect(trace.locator("tbody td:nth-child(2)")).toHaveText([
    "0.70711",
    "0.70711",
  ]);
  await button(trace, "下一步").click();
  await expect(probabilities).toHaveText(["100%", "0%"]);
  await submit(page, "AC");
});

test("a relative minus sign changes the canceled row in either language on a narrow screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  const lesson = bank.find((p) => p.id === "read-minus");
  await page.goto("#/problem/" + lesson.id);
  const demo = page.locator(".interference");
  const input = demo.getByRole("combobox");
  await input.selectOption({ label: "|−⟩" });
  const amplitudes = demo.locator(".column-vector dd");
  const odds = demo.locator(".spin-probability b");
  await expect(odds).toHaveText(["50%", "50%"]);
  await button(demo, "H").click();
  await expect(demo.locator(".contributions")).toContainText("½ − ½ = 0");
  await expect(demo.locator(".contributions")).toContainText("½ + ½ = 1");
  await expect(odds).toHaveText(["0%", "100%"]);
  await button(page, "Switch to English").click();
  await expect(page.locator(".concept h3")).toHaveText(
    lesson.en.concept.question,
  );
  await expect(page.locator(".experiment")).toContainText(
    lesson.en.concept.experiment,
  );
  await expect(input).toHaveValue("1");
  await expect(button(demo, "H")).toHaveAttribute("aria-pressed", "true");
  for (const [name, pair] of [
    ["No gate", ["1/√2", "−1/√2"]],
    ["X", ["−1/√2", "1/√2"]],
    ["Z", ["1/√2", "1/√2"]],
  ]) {
    await button(demo, name).click();
    await expect(amplitudes).toHaveText(pair);
    await expect(odds).toHaveText(["50%", "50%"]);
  }
  await button(demo, "H").click();
  await expect(odds).toHaveText(["0%", "100%"]);
  await input.selectOption({ label: "|+⟩" });
  await expect(odds).toHaveText(["100%", "0%"]);
  expect(
    await demo.evaluate((node) => node.scrollWidth <= node.clientWidth),
  ).toBe(true);
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test("contrast a second H on a new wire with a second H on the same wire", async ({
  page,
}) => {
  await page.goto("#/problem/uniform-pair");
  await button(page, "两位各做 H").click();
  await expect(
    page.locator(".explore .gate-comparison td:last-child small"),
  ).toHaveText(["25%", "25%", "25%", "25%"]);
  await button(page, "同一位做两次").click();
  await expect(
    page.locator(".explore .register tbody tr").last().locator("td"),
  ).toHaveText(["0", "0"]);
  await button(page, "测 100 次").click();
  await expect(page.locator(".sample-counts")).toHaveText("100 次都读到 00");
  await expect(page.locator(".submission-title")).toHaveCount(0);
});

test("an interactive angle example previews the current orientation while keeping a running draft intact", async ({
  page,
}) => {
  await page.goto("#/problem/half-turn");
  const demo = page.locator(".gate-demo");
  await demo.locator(".gate-angle input").fill("60");
  await expect(demo.locator(".spin-probability b")).toHaveText(["75%", "25%"]);
  await button(demo, "播放").click();
  await expect(button(demo, "暂停")).toBeVisible();
  await expect(button(demo, "播放")).toBeVisible();
  await expect(demo.locator(".spin-controls output")).toHaveText("60°");
  await expect(demo.locator(".spin-probability b")).toHaveText(["75%", "25%"]);
});
