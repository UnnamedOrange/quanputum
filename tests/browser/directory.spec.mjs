import { expect, test } from "@playwright/test";
import { topics } from "../../src/learning/topics.ts";
import { chapters, stages } from "../../src/problems/course.ts";
import { button } from "./helpers.mjs";

test("the circuit lab opens a complete localized directory with chapter and exercise links", async ({
  page,
}) => {
  await page.goto("#/lab");
  await page.locator('.lab-modes a[href="#/lab/experiments"]').click();
  await expect(page.locator("header a[aria-current=page]")).toHaveAttribute(
    "href",
    "#/lab",
  );
  await expect(page.locator(".experiment-stage")).toHaveCount(stages.length);
  await expect(page.locator(".experiment-stage h3")).toHaveCount(
    chapters.length,
  );
  const entries = page.locator(".directory-entry");
  const exercises = [...new Set(topics.map((item) => item.exercise))];
  await expect(entries).toHaveCount(exercises.length);
  const urls = await entries.evaluateAll((rows) =>
    rows.map((row) => [...row.querySelectorAll("a")].map((a) => a.hash)),
  );
  expect(urls).toEqual(
    exercises.map((exercise) => [
      "#/problem/" + exercise,
      ...topics
        .filter((item) => item.exercise === exercise)
        .map((item) => "#/learn/" + item.id),
    ]),
  );
  await page.locator(".directory-nav button").last().click();
  await expect(page.locator(".experiment-stage h2").last()).toBeFocused();
  await button(page, "Switch to English").click();
  await page.setViewportSize({ width: 320, height: 740 });
  await expect(page.locator(".directory-nav h2")).toHaveText("Experiments");
  await expect(entries.last()).toContainText(topics.at(-1).title[1]);
  expect(
    await page.evaluate(
      () => document.body.scrollWidth - document.body.clientWidth,
    ),
  ).toBe(0);
  await page.locator(".lab-modes a:last-child").click();
  await expect(page).toHaveURL("#/lab");
  await page.goto("#/lab/unknown");
  await expect(page.locator("main h2")).toHaveText("Page not found");
});
test("visiting and checking an answer do not mark an experiment complete", async ({
  page,
}) => {
  await page.goto("#/lab/experiments");
  const resume = page.locator(".directory-resume .primary");
  await resume.click();
  await page.locator(".prediction button").first().click();
  await page.locator('.study-nav a[href="#/lab/experiments"]').click();
  await expect(resume).toHaveAttribute("href", "#/learn/readout");
  await resume.click();
  await page.locator(".study-step .primary").click();
  await expect(page).toHaveURL("#/learn/flip");
  await page.goto("#/lab/experiments");
  await page.reload();
  await expect(resume).toHaveAttribute("href", "#/learn/flip");
  await expect(page.locator(".directory-entry .finished")).toHaveCount(1);
});
