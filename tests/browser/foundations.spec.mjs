import { expect, test } from "@playwright/test";
import { nextStep } from "../../src/learning/path.ts";
import { principles } from "../../src/learning/principles.ts";
import { topics } from "../../src/learning/topics.ts";
import { button, edit, solve, submit } from "./helpers.mjs";

async function expectQuestionFirst(page) {
  const order = await page
    .locator(".prediction,.study-bench,.study-content")
    .evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect()));
  const [question, experiment, explanation] = order;
  expect(question.bottom).toBeLessThanOrEqual(experiment.top);
  expect(experiment.bottom).toBeLessThanOrEqual(explanation.top);
}

test("all guided activities end at the associated exercise and share a stable URL", async ({
  page,
}) => {
  for (const topic of topics) {
    await page.goto("#/learn/" + topic.id);
    await expect(page.locator(".study-title")).toHaveText(topic.title[0]);
    await expect(page.locator("header a[aria-current=page]")).toHaveAttribute(
      "href",
      "#/lab",
    );
    const { group, next } = nextStep(topic);
    const practice = "#/problem/" + topic.exercise;
    await expect(page.locator(".apply-study")).toHaveAttribute(
      "href",
      practice,
    );
    await expect(page.locator(".study-step .primary")).toHaveAttribute(
      "href",
      next ? "#/learn/" + next.id : practice,
    );
    if (group.length > 1) {
      await expect(page.locator(".study-index a")).toHaveCount(group.length);
      await expect(
        page.locator(".study-index [aria-current=page]"),
      ).toHaveAttribute("href", "#/learn/" + topic.id);
    }
    await expectQuestionFirst(page);
    const check = principles[topic.id].check;
    const choices = page.locator(".prediction-choices button");
    const result = page.locator(".prediction [role=status]");
    await expect(result).toBeEmpty();
    await choices.nth((check.answer + 1) % check.options.length).click();
    await expect(result).toContainText("再试一次");
    await choices.nth(check.answer).click();
    await expect(result).toContainText("判断正确");
    await expect(result).toContainText(check.explanation[0]);
  }
  await page.reload();
  await expect(page.locator(".study-title")).toHaveText(topics.at(-1).title[0]);
  await page.goto("#/learn/missing");
  await expect(page.locator("main h2")).toHaveText("页面不存在");
});

test("fresh trials lead to a one-line circuit and the first coding exercise", async ({
  page,
}) => {
  await page.goto("#/learn/readout");
  await expect(page.locator(".readout-row strong")).toHaveText([
    "对照 · 起点 0",
    "对照 · 起点 1",
    "随机数发生器",
  ]);
  const totals = page.locator(".readout-counts");
  await button(page, "各测一次").click();
  await expect(totals.first()).toHaveText("0");
  await expect(totals.nth(1)).toHaveText("1");
  await button(page, "反复测同一份").click();
  await expect(totals.last()).toHaveText("等待测量");
  await button(page, "各测 100 次").click();
  await expect(totals.last()).toHaveText(/^100 次都读到 [01]$/);
  await page.locator(".study-step .primary").click();
  await expect(page).toHaveURL("#/learn/flip");
  const demo = page.locator(".first-gates");
  await expect(demo.locator("pre")).toHaveText("qc.x(0)");
  for (const initial of [0, 1]) {
    await button(demo, String(initial)).click();
    for (const [label, result] of [
      ["X", 1 - initial],
      ["X × 2", initial],
      ["不加门", initial],
    ]) {
      await button(demo, label).click();
      await button(demo, "运行一次").click();
      await expect(
        demo.locator(".first-outcome[aria-current=true] strong"),
      ).toHaveText(String(result));
    }
  }
  await button(demo, "X").click();
  await expect(demo.locator(".first-outcome strong")).toHaveText(["1", "0"]);
  await button(demo, "运行 100 次").click();
  await expect(
    demo.locator(".first-outcome").first().locator("strong"),
  ).toHaveText("1");
  await expect(
    demo.locator(".first-outcome[aria-current=true] strong"),
  ).toHaveText("100 次都读到 0");
  await button(page, "Switch to English").click();
  await expect(
    demo.locator(".first-outcome[aria-current=true] strong"),
  ).toHaveText("All 100 read 0");
  await page.locator(".study-step .primary").click();
  await expect(page).toHaveURL("#/problem/first-gate");
});

test("a second H recovers the original bit and both measurements locate it", async ({
  page,
}) => {
  await page.goto("#/learn/contrast");
  const demo = page.locator(".first-gates");
  await button(demo, "H × 2").click();
  for (const value of [0, 1]) {
    await button(demo, String(value)).click();
    await button(demo, "运行一次").click();
    await expect(
      demo.locator(".first-outcome[aria-current=true] strong"),
    ).toHaveText(String(value));
  }
  await page.locator(".study-step .primary").click();
  await expect(page).toHaveURL("#/learn/coordinates");
  const controls = page.locator(".trial-heading");
  const readings = page.locator(".coordinate-readings strong");
  const coords = page.locator(".reading-axis output");
  await button(page, "3 画点").click();
  for (const [start, gate, x, z] of [
    [0, "不加门", "0", "+1"],
    [1, "不加门", "0", "−1"],
    [0, "加一次 H", "+1", "0"],
    [1, "加一次 H", "−1", "0"],
  ]) {
    await button(controls, String(start)).click();
    await button(controls, gate).click();
    const measured = gate === "不加门" ? 0 : 1;
    const expected = [x, z];
    await expect(page.locator(".coordinate-demo figcaption .mono")).toHaveText(
      "(x, z) = (" + x + ", " + z + ")",
    );
    await expect(coords).toHaveText(expected);
    await expect(page.locator(".map-row th .mono")).toHaveText(z);
    await expect(page.locator("th.map-column .mono")).toHaveText(x);
    await expect(page.locator(".map-row td.map-column button")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(readings.nth(measured)).toHaveText("总是 " + start);
    await expect(readings.nth(1 - measured)).toHaveText("0 和 1 各半");
    await button(page, "各测一次").click();
    await expect(readings.nth(measured)).toHaveText(String(start));
    await expect(readings.nth(1 - measured)).toHaveText(/^[01]$/);
    await button(page, "各测 100 次").click();
    await expect(readings.nth(measured)).toHaveText("100 次都读到 " + start);
    await expect(coords).toHaveText(expected);
  }
  await expect(page.locator(".reading-circuit")).toHaveText([
    "起点 1 → H",
    "起点 1 → H → H",
  ]);
  await expect(page.locator(".reading-axis").first().locator("b")).toHaveText([
    "0%",
    "100%",
  ]);
  await button(page, "正左方 (−1, 0)").click();
  await expect(page.locator(".prediction [role=status]")).toContainText(
    "判断正确",
  );
  await button(page, "Switch to English").click();
  await expect(readings.last()).toHaveText("All 100 read 1");
  await expect(coords).toHaveText(["−1", "0"]);
  await expect(page.locator(".reading-axis").first()).toContainText("Always 1");
});

test("each point replaces its preparation in the same table cell", async ({
  page,
}) => {
  await page.goto("#/learn/coordinates");
  const chart = page.locator(".position-map");
  const steps = page.locator(".map-steps button");
  const names = chart.locator("tbody button");
  const middle = chart.locator("tbody tr").nth(1);
  const point = chart.locator("button[aria-pressed=true]");
  await expect(names).toHaveText(["起点 0", "0 → H", "1 → H", "起点 1"]);
  await expect(middle.locator("button")).toHaveCount(2);
  await expect(chart.locator("svg")).toHaveCount(0);
  await expect(page.locator(".reading-axis")).toHaveCount(1);
  for (const start of [0, 1]) {
    await middle.getByRole("button").nth(start).click();
    await expect(page.locator(".coordinate-readings strong")).toHaveText([
      "0 和 1 各半",
      "总是 " + start,
    ]);
  }
  await button(page, "各测 100 次").click();
  const results = page.locator(".coordinate-readings strong");
  const readings = await results.allTextContents();
  await page.locator(".map-advance").click();
  await expect(chart.locator("thead tr").last().locator("th")).toHaveText([
    "总是 1",
    "各半",
    "总是 0",
  ]);
  await expect(middle.locator("td")).toHaveText(["1 → H", "", "0 → H"]);
  await page.locator(".map-advance").click();
  await expect(results).toHaveText(readings);
  await expect(chart.locator(".map-dot")).toHaveCount(4);
  await expect(chart.locator(".state-plane")).toHaveCount(1);
  await expect(chart.locator("figcaption .mono")).toHaveText(
    "(x, z) = (−1, 0)",
  );
  await page.locator(".map-advance").click();
  await expect(results).toHaveText(readings);
  await expect(chart.locator("svg")).toHaveCount(0);

  const center = () =>
    point.evaluate((button) => {
      const r = button.getBoundingClientRect();
      const table = button.closest("table").getBoundingClientRect();
      return [r.x + r.width / 2 - table.x, r.y + r.height / 2 - table.y];
    });
  for (const locale of ["zh", "en"]) {
    if (locale === "en") await button(page, "Switch to English").click();
    for (const width of [1360, 320]) {
      await page.setViewportSize({ width, height: 920 });
      for (const [row, col, x, z] of [
        [0, 1, "0", "+1"],
        [1, 0, "−1", "0"],
        [1, 2, "+1", "0"],
        [2, 1, "0", "−1"],
      ]) {
        await steps.nth(1).click();
        await chart
          .locator("tbody tr")
          .nth(row)
          .getByRole("cell")
          .nth(col)
          .getByRole("button")
          .click();
        const before = await center();
        await steps.nth(2).click();
        const after = await center();
        expect(
          Math.hypot(before[0] - after[0], before[1] - after[1]),
        ).toBeLessThan(1);
        await expect(chart.locator("figcaption .mono")).toHaveText(
          "(x, z) = (" + x + ", " + z + ")",
        );
      }
    }
  }
  await expect(page.locator(".coordinate-readings strong")).toHaveText([
    "Always 1",
    "0 or 1, 50/50",
  ]);
  await expect(page.locator(".reading-axis output")).toHaveText(["0", "−1"]);
});

test("completed experiments keep their titles aligned with the numbered steps", async ({
  page,
}) => {
  await page.goto("#/learn/balance");
  for (const next of ["contrast", "coordinates", "vector"]) {
    await page.locator(".study-step .primary").click();
    await expect(page).toHaveURL("#/learn/" + next);
  }
  const list = page.locator(".study-index");
  await expect(list.locator(".success")).toHaveCount(3);
  await expect(list.locator(".mono")).toHaveText("07");
  for (const english of [false, true]) {
    if (english) await button(page, "Switch to English").click();
    for (const width of [1360, 851]) {
      await page.setViewportSize({ width, height: 940 });
      const positions = await list.locator("a").evaluateAll((links) =>
        links.map((link) => {
          const range = document.createRange();
          range.selectNodeContents(link.lastChild);
          const title = range.getClientRects()[0];
          const marker = link.firstElementChild.getBoundingClientRect();
          return [title.x, marker.x + marker.width / 2];
        }),
      );
      const reference = positions.at(-1);
      for (const [left, center] of positions) {
        expect(Math.abs(left - reference[0])).toBeLessThan(1);
        expect(Math.abs(center - reference[1])).toBeLessThan(1);
      }
    }
  }
});

test("acceptance offers the next experiment before exercise 011 and preserves the editor", async ({
  page,
}) => {
  await page.goto("#/problem/return-zero");
  await edit(page, "# saved draft");
  await page.goto("#/problem/plus");
  await solve(page);
  await expect(page.locator("a.feedback")).toHaveAttribute(
    "href",
    "#/problem/return-zero",
  );
  const link = page.locator(".study-suggestion");
  await expect(link).toHaveAttribute("href", "#/learn/interference");
  await link.click();
  await button(page, "H").click();
  await button(page, "H × 1").click();
  await expect(page.locator(".spin-probability b")).toHaveText(["50%", "50%"]);
  await button(page, "H × 2").click();
  await expect(page.locator(".spin-probability b")).toHaveText(["100%", "0%"]);
  await page.locator(".study-step .primary").click();
  await expect(page).toHaveURL("#/learn/mixture");
  await page.locator(".study-step .primary").click();
  await expect(page).toHaveURL("#/problem/return-zero");
  await expect(page.locator(".cm-content")).toHaveText("# saved draft");
});
test("the probability question gives the rule and the experiment reproduces its numbers", async ({
  page,
}) => {
  await page.goto("#/learn/vector");
  const amplitudes = page.locator(".column-vector");
  const probabilities = page.locator(".spin-probability b");
  const review = page.locator(".prediction");
  await expect(review).toContainText(principles.vector.check.given[0]);
  await expect(amplitudes.locator("dt")).toHaveText(["|0⟩", "|1⟩"]);
  await expect(amplitudes.locator("dd")).toHaveText(["0.866", "−0.5"]);
  await expect(probabilities).toHaveText(["75%", "25%"]);
  await button(page, "X").click();
  await expect(page.locator(".spin-odds strong")).toHaveText("先做 H 再测量");
  await expect(probabilities).toHaveText(["6.7%", "93.3%"]);
  await button(page, "+").click();
  await expect(probabilities).toHaveText(["93.3%", "6.7%"]);
  await button(page, "Z").click();
  await expect(probabilities).toHaveText(["75%", "25%"]);
  await expect(review.getByRole("heading")).toContainText(
    "读数 1 对应的振幅是 −0.5",
  );
  await button(review, "25%").click();
  await expect(review.getByRole("status")).toContainText("再试一次");
  await button(review, "75%").click();
  await expect(review.getByRole("status")).toContainText("判断正确");
  await expect(review.getByRole("status")).toContainText("100% − 25% = 75%");
  await button(page, "−").click();
  await page.getByRole("slider", { name: "沿 Z 读到 1 的概率" }).fill("36");
  await expect(amplitudes.locator("dd")).toHaveText(["0.8", "−0.6"]);
  await expect(probabilities).toHaveText(["64%", "36%"]);
  await button(page, "Switch to English").click();
  await expect(review.getByRole("heading")).toContainText(
    "amplitude for outcome 1",
  );
  await expect(review.getByRole("status")).toContainText("Correct");
  await page.goto("#/learn/interference");
  await expect(review.getByRole("heading")).toContainText("zero amplitude");
  await button(review, "Outcome 0").click();
  await expect(review.getByRole("status")).toContainText("Correct");
});

test("the same real amplitudes generate the point, the circle and its projection on the sphere", async ({
  page,
}) => {
  await page.goto("#/learn/vector");
  await button(page, "+").click();
  const figure = page.locator(".vector-plot");
  const caption = figure.locator("figcaption");
  const settings = figure.locator(".vector-settings circle");
  await expect(figure.locator(".unit-marks circle")).toHaveCount(4);
  await expect(settings).toHaveCount(0);
  const slider = page.getByRole("slider", { name: "沿 Z 读到 1 的概率" });
  await slider.press("Home");
  await expect(caption).toHaveText("(x, z) = (0, +1)");
  await slider.fill("25");
  await expect(caption).toHaveText("(x, z) = (+0.866, +0.5)");
  await button(page, "−").click();
  await expect(caption).toHaveText("(x, z) = (−0.866, +0.5)");
  await button(page, "X").click();
  await button(page, "测 100 次").click();
  const sample = page.locator(".sample-counts");
  const before = await sample.textContent();
  await button(page, "全部位置").click();
  await expect(settings).toHaveCount(202);
  const error = await settings.evaluateAll((nodes) =>
    Math.max(
      ...nodes.map((dot) =>
        Math.abs(
          Math.hypot(
            Number(dot.getAttribute("cx")),
            Number(dot.getAttribute("cy")),
          ) - 100,
        ),
      ),
    ),
  );
  expect(error).toBeLessThan(1e-10);
  await expect(caption).toHaveText("(x, z) = (−0.866, +0.5)");
  await button(page, "布洛赫球").click();
  await expect(caption).toHaveText("(x, y, z) = (−0.866, 0, +0.5)");
  const refs = figure.locator(".sphere-references circle");
  await expect(refs).toHaveCount(202);
  const position = await refs.nth(25).getAttribute("cx");
  await page.getByRole("slider", { name: "布洛赫球视角" }).press("ArrowLeft");
  await expect(refs.nth(25)).not.toHaveAttribute("cx", position);
  await expect(caption).toHaveText("(x, y, z) = (−0.866, 0, +0.5)");
  await expect(page.locator(".spin-probability b")).toHaveText([
    "6.7%",
    "93.3%",
  ]);
  await button(page, "Switch to English").click();
  await button(page, "One point").click();
  await expect(caption).toHaveText("(x, z) = (−0.866, +0.5)");
  await button(page, "切换为中文").click();
  await expect(sample).toHaveText(before);
  await expect(slider).toHaveValue("25");
});

test("a height-controlled preparation links probability to amplitude before programming", async ({
  page,
}) => {
  await page.goto("#/learn/vector");
  const slider = page.getByRole("slider", { name: "沿 Z 读到 1 的概率" });
  await button(page, "+").click();
  await slider.press("End");
  await expect(page.locator(".column-vector dd")).toHaveText(["0", "1"]);
  await slider.fill("25");
  await expect(page.locator(".column-vector dd")).toHaveText(["0.866", "0.5"]);
  await expect(page.locator(".spin-probability b")).toHaveText(["75%", "25%"]);
  await button(page, "−").click();
  await expect(page.locator(".column-vector dd")).toHaveText(["0.866", "−0.5"]);
  await expect(page.locator(".spin-probability b")).toHaveText(["75%", "25%"]);
  await slider.fill("50");
  await expect(page.locator(".trial-note")).toContainText("减态 |−⟩");
  await button(page, "X").click();
  await expect(page.locator(".spin-probability b")).toHaveText(["0%", "100%"]);
  await button(page, "测 100 次").click();
  await expect(page.locator(".sample-counts")).toHaveText("100 次都读到 1");
  await expect(page.locator(".spin-probability .mono")).toHaveText([
    "P(0)",
    "P(1)",
  ]);
  await expect(page.locator(".trial-note")).toContainText("= −1");
  await button(page, "+").click();
  await expect(page.locator(".trial-note")).toContainText("加态 |+⟩");
  await expect(page.locator(".spin-probability b")).toHaveText(["100%", "0%"]);
  await button(page, "测 100 次").click();
  await expect(page.locator(".sample-counts")).toHaveText("100 次都读到 0");
  await button(page, "Z").click();
  await expect(page.locator(".spin-probability b")).toHaveText(["50%", "50%"]);
  await slider.fill("25");
  await button(page, "布洛赫球").click();
  const view = page.getByRole("slider", { name: "布洛赫球视角" });
  const old = await view.getAttribute("aria-valuenow");
  await view.press("ArrowLeft");
  await expect(view).not.toHaveAttribute("aria-valuenow", old);
  await button(page, "还原视角").click();
  await expect(view).toHaveAttribute("aria-valuenow", old);
  await expect(page.locator(".spin-probability b")).toHaveText(["75%", "25%"]);
  await page.locator(".study-step .primary").click();
  await expect(page).toHaveURL("#/problem/plus");
  await button(page, "1").click();
  await button(page, "X").click();
  const progress = page.getByRole("slider", { name: "旋转进度" });
  await progress.press("Home");
  await expect(page.locator(".spin-probability b")).toHaveText(["0%", "100%"]);
  await button(page, "测 100 次").click();
  await expect(page.locator(".sample-counts")).toHaveText("100 次都读到 1");
  await progress.fill("500");
  await expect(page.locator(".spin-probability b")).toHaveText(["50%", "50%"]);
  await progress.press("End");
  await expect(page.locator(".column-vector dd")).toHaveText(["1", "0"]);
  await button(page, "测 100 次").click();
  await expect(page.locator(".sample-counts")).toHaveText("100 次都读到 0");
  await page.goto("#/learn/flip");
  await page.locator(".apply-study").click();
  const original = await page.locator(".cm-content").innerText();
  await button(page, "1").click();
  await button(page, "X").click();
  expect(await page.locator(".cm-content").innerText()).toBe(original);
  await edit(page, original.replace("# 在此构建电路", "qc.x(0)"));
  await button(page, "运行").click();
  const sphere = page.locator(".trace-qubit");
  await expect(sphere.locator("summary")).toBeVisible();
  await expect(sphere).not.toHaveAttribute("open", "");
  await expect(page.locator(".state-grid tbody tr")).toContainText(["100%"]);
  await sphere.locator("summary").click();
  await expect(page.locator(".trace-qubit .column-vector dd")).toHaveText([
    "0",
    "1",
  ]);
  await submit(page, "AC");
});

test("fresh coherent and discarded preparations agree until analyzed", async ({
  page,
}) => {
  await page.goto("#/learn/mixture");
  const odds = page.locator(".spin-probability b");
  await expect(odds).toHaveText(["50%", "50%", "50%", "50%"]);
  await expect(page.locator(".density-matrix span")).toHaveText([
    "0.5",
    "0.5",
    "0.5",
    "0.5",
    "0.5",
    "0",
    "0",
    "0.5",
  ]);
  await button(page, "加 H").click();
  await expect(odds).toHaveText(["100%", "0%", "50%", "50%"]);
  await button(page, "各测 100 次").click();
  await expect(page.locator(".sample-counts .mono").first()).toHaveText(
    "0 × 100　1 × 0",
  );
  await page.getByRole("slider", { name: "中途测量的比例" }).fill("50");
  await expect(odds).toHaveText(["100%", "0%", "75%", "25%"]);
  await expect(page.locator(".sample-counts .mono")).toHaveCount(0);
  await button(page, "Switch to English").click();
  await expect(odds).toHaveText(["100%", "0%", "75%", "25%"]);
  await button(page, "Direct").click();
  await expect(
    page.locator(".density-matrix").last().locator("span"),
  ).toHaveText(["0.5", "0.25", "0.25", "0.5"]);
});

test("changing the readout distinguishes imaginary signs and joint correlations", async ({
  page,
}) => {
  await page.goto("#/learn/phase");
  const odds = page.locator(".spin-probability b");
  await button(page, "H").click();
  await expect(odds).toHaveText(["50%", "50%"]);
  await button(page, "S† → H").click();
  await expect(odds).toHaveText(["100%", "0%"]);
  await page.getByRole("slider", { name: "相对相位" }).fill("270");
  await expect(odds).toHaveText(["0%", "100%"]);
  await page.locator(".study-step .primary").click();
  await expect(page).toHaveURL("#/problem/phase-s");
  await page.goto("#/learn/pair");
  const joint = page.locator(".joint-odds strong");
  await expect(joint).toHaveText(["50%", "0%", "0%", "50%"]);
  await button(page, "加 H").click();
  await expect(joint).toHaveText(["50%", "0%", "0%", "50%"]);
  await button(page, "测一位后丢弃读数").click();
  await expect(joint).toHaveText(["25%", "25%", "25%", "25%"]);
});

test("scrubbing a rotation keeps the slider and amplitude rows stable", async ({
  page,
}) => {
  await page.goto("#/learn/interference");
  await button(page, "H").click();
  const slider = page.locator(".spin-controls input");
  const geometry = () =>
    slider.evaluate((el) => {
      const { y, width } = el.getBoundingClientRect();
      const panel = el.closest(".bloch-panel");
      return [
        y - panel.getBoundingClientRect().top,
        width,
        panel.querySelector(".column-vector")?.clientHeight,
      ];
    });
  for (const mode of ["column", "matrix"]) {
    if (mode === "matrix") await page.locator(".matrix-mode").click();
    for (const width of [320, 390, 414, 483, 490, 930, 1440]) {
      await page.setViewportSize({ width, height: 940 });
      await slider.fill("0");
      const start = await geometry();
      for (const point of ["315", "500", "815", "1000"]) {
        await slider.fill(point);
        expect(await geometry(), mode + " · " + width + " · " + point).toEqual(
          start,
        );
      }
    }
  }
});

test("experiment controls and equations fit both languages on a narrow screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 });
  for (let i = 0; i < 2; i++) {
    for (const topic of topics) {
      await page.goto("#/learn/" + topic.id);
      await expect(page.locator(".study-title")).toHaveText(topic.title[i]);
      if (principles[topic.id].equation)
        await expect(
          page.locator(".equation mjx-container > svg"),
        ).toBeVisible();
      else await expect(page.locator(".equation")).toHaveCount(0);
      await expect(page.locator(".prediction h2")).toHaveText(
        principles[topic.id].check.question[i],
      );
      await expectQuestionFirst(page);
      await page.locator(".prediction-choices button").first().click();
      const more = page.locator(".study-derivation");
      if (await more.count()) {
        await more.locator("summary").click();
        await expect(more.locator("mjx-container > svg")).toBeVisible();
      }
      await expect(page.locator("[data-mjx-error]")).toHaveCount(0);
      expect(
        await page
          .locator(".foundations")
          .evaluate((root) =>
            [
              root,
              ...root.querySelectorAll(
                ".discovery,.study-content,.prediction,.readout-strip,.spin-info,.sphere-duo,.density-matrix,.study-content mjx-container",
              ),
            ].every((el) => el.scrollWidth <= el.clientWidth + 1),
          ),
      ).toBe(true);
    }
    if (!i) await button(page, "Switch to English").click();
  }
});
