import { expect, test } from "@playwright/test";
import { topics } from "../../src/learning/topics.ts";
import { chapters, stages } from "../../src/problems/course.ts";
import { bank } from "../bank.mjs";
import { button, solve } from "./helpers.mjs";

test("the learning path opens directly on chapters and puts each exercise above its experiments", async ({
  page,
}) => {
  await page.goto("#/");
  await expect(page.locator(".home-grid > section > :first-child")).toHaveClass(
    "course-stage",
  );
  await expect(page.locator(".chapter [aria-current=step]")).toHaveCount(0);
  await expect(page.locator(".course-stage")).toHaveCount(stages.length);
  await expect(page.locator(".chapter")).toHaveCount(chapters.length);
  await expect(page.locator(".chapter-title[aria-expanded=true]")).toHaveCount(
    1,
  );
  await button(page, "全部展开").click();
  const ordered = await page
    .locator(".chapter .study-links a, .task-row a")
    .evaluateAll((links) => links.map((a) => a.hash));
  expect(ordered).toEqual(
    bank.flatMap((p) => [
      "#/problem/" + p.id,
      ...topics
        .filter((t) => t.exercise === p.id)
        .map((t) => "#/learn/" + t.id),
    ]),
  );
  const steps = await page
    .locator(".task-row a")
    .evaluateAll((links) => links.map((a) => a.hash));
  expect(steps).toEqual(bank.map((p) => "#/problem/" + p.id));
  await button(page, "Switch to English").click();
  await expect(page.locator(".course-stage h2").first()).toContainText(
    stages[0].en,
  );
  await button(page, "Collapse all").click();
  await expect(page.locator(".task-row")).toHaveCount(0);
  await page.goto("#/problems");
  await expect(page.locator(".listing tbody a")).toHaveCount(steps.length);
  expect(
    await page
      .locator(".listing tbody a")
      .evaluateAll((links) => links.map((a) => a.hash)),
  ).toEqual(steps);
});

test("the path marks the exercise that was opened, including after acceptance and reload", async ({
  page,
}) => {
  const boundary = bank.findIndex((p) => p.chapter !== bank[0].chapter);
  const current = bank[boundary - 1],
    next = bank[boundary];
  const url = "#/problem/" + next.id;
  await page.goto("#/problem/" + current.id);
  await solve(page);
  await expect(page.locator("a.feedback")).toHaveAttribute("href", url);
  await page.goto("#/");
  await page.reload();
  const selected = page.locator(".chapter [aria-current=step]");
  await expect(selected).toHaveAttribute("href", "#/problem/" + current.id);
  await expect(page.locator(".progress .digits")).toHaveText(
    "1 / " + bank.length,
  );
  await selected.click();
  await page.locator(`.crumb a[href="${url}"]`).click();
  await expect(page.locator(".statement h2")).toContainText(next.title);
  await button(page, "提示").click();
  await page.locator(".task a.review").click();
  await expect(page).toHaveURL("#/problem/" + next.review);
  await expect(page.locator(".statement h2")).toContainText(
    bank.find((p) => p.id === next.review).title,
  );
  await page.goBack();
  await expect(page.locator(".statement h2")).toContainText(next.title);
});

test("the first sequence resumes in order and hands off to exercise 001", async ({
  page,
}) => {
  await page.goto("#/");
  await page.locator(".experiments-link").click();
  await expect(page.locator(".directory-resume .primary")).toHaveAttribute(
    "href",
    "#/learn/readout",
  );
  await page.locator(".directory-resume .primary").click();
  for (const [i, topic] of topics
    .filter((t) => t.exercise === bank[0].id)
    .entries()) {
    await expect(page.locator(".study-title")).toHaveText(topic.title[0]);
    await page.locator(".study-nav a").last().click();
    await page.reload();
    await expect(
      page.locator(".chapter .study-links [aria-current=step]"),
    ).toHaveAttribute("href", "#/learn/" + topic.id);
    await expect(page.locator(".experiment-count .mono")).toHaveText(
      i + " / " + topics.length,
    );
    await page.locator(".chapter .study-links [aria-current=step]").click();
    await page.locator(".study-step .primary").click();
  }
  await expect(page).toHaveURL("#/problem/first-gate");
  await expect(page.locator(".statement h2")).toContainText(bank[0].title);
  await page.goto("#/");
  await expect(page.locator(".task-row [aria-current=step]")).toHaveAttribute(
    "href",
    "#/problem/first-gate",
  );
  await expect(page.locator(".progress .digits")).toHaveText(
    "0 / " + bank.length,
  );
});

test("reference pages return to the actual lesson without marking it complete", async ({
  page,
}) => {
  const trail = page.locator(".course-trail");
  const back = trail.locator(".course-return");
  await page.goto("#/docs");
  await expect(trail.locator("a")).toHaveAttribute("href", "#/");
  await page.goto("#/learn/vector");
  await expect(page.locator(".study-title")).toBeVisible();
  await expect(trail.locator(".course-exercise")).toHaveAttribute(
    "href",
    "#/problem/plus",
  );
  for (const path of [
    "#/docs",
    "#/history",
    "#/problems",
    "#/settings",
    "#/lab",
    "#/lab/experiments",
  ]) {
    await page.goto(path);
    await expect(back).toHaveAttribute("href", "#/learn/vector");
  }
  await button(page, "Switch to English").click();
  await page.setViewportSize({ width: 320, height: 780 });
  await expect(back).toContainText("Back to lab 07");
  await back.click();
  await expect(page).toHaveURL("#/learn/vector");
  await trail.locator("a").first().click();
  await expect(page.locator(".experiment-count .mono")).toHaveText(
    "0 / " + topics.length,
  );
  await expect(page.locator(".chapter [aria-current=step]")).toHaveAttribute(
    "href",
    "#/learn/vector",
  );
  await page.locator('.task-row a[href="#/problem/plus"]').click();
  await expect(page.locator(".statement h2")).toBeVisible();
  await page.goto("#/history");
  await page.reload();
  await expect(back).toHaveAttribute("href", "#/problem/plus");
  await back.click();
  await expect(page.locator(".crumb > a")).toHaveAttribute("href", "#/");
});
