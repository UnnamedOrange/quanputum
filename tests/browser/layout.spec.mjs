import { expect, test } from "@playwright/test";
import { button, solve } from "./helpers.mjs";

test("status icons stay circular and centered on both lists", async ({
  page,
}) => {
  await page.goto("#/problem/first-gate");
  await solve(page);
  for (const path of ["#/problems", "#/"]) {
    await page.goto(path);
    const status = page.locator(".status.solved").first();
    await expect(status).toBeVisible();
    for (const width of [320, 375, 760, 960, 1440]) {
      await page.setViewportSize({ width, height: 840 });
      const outer = await status.boundingBox();
      const icon = await status.locator("svg").boundingBox();
      expect(outer.width).toBe(outer.height);
      for (const [pos, size] of [
        ["x", "width"],
        ["y", "height"],
      ]) {
        expect(outer[pos] + outer[size] / 2).toBeCloseTo(
          icon[pos] + icon[size] / 2,
          0,
        );
      }
    }
  }
});

test("localized pages fit small viewports and typeset equations without external requests", async ({
  page,
  baseURL,
}) => {
  const external = [];
  const origin = new URL(baseURL).origin;
  page.on("request", (r) => {
    if (r.url().startsWith("http") && new URL(r.url()).origin !== origin)
      external.push(r.url());
  });
  await page.goto("#/problem/qft");
  await page.locator(".derivation summary").click();
  await expect(
    page.locator(".equation mjx-container svg").first(),
  ).toBeVisible();
  await expect(page.locator("[data-mjx-error]")).toHaveCount(0);
  await button(page, "Switch to English").click();
  await expect(page).toHaveTitle("quanputum");
  for (const width of [320, 390, 720, 1024]) {
    await page.setViewportSize({ width, height: 844 });
    for (const [url, selector] of [
      ["#/problem/qft", ".equation mjx-container"],
      ["#/settings", ".settings"],
      ["#/lab/experiments", ".directory-entry"],
      ["#/changelog", ".changelog"],
      ["#/problems", ".listing"],
      ["#/", ".chapter"],
    ]) {
      await page.goto(url);
      const closed = page.locator(".derivation:not([open]) summary");
      if (url === "#/problem/qft") {
        await page.locator(".derivation").waitFor();
        if (await closed.count()) await closed.click();
      }
      await expect(page.locator(selector).first()).toBeVisible();
      expect(
        await page.evaluate(
          () => document.body.scrollWidth - document.body.clientWidth,
        ),
        url + " at " + width,
      ).toBe(0);
    }
  }
  expect(external).toEqual([]);
});
async function openDualScreen(page, path) {
  await page.setViewportSize({ width: 740, height: 790 });
  await page.goto(path);
  const device = await page.context().newCDPSession(page);
  await device.send("Emulation.setDeviceMetricsOverride", {
    width: 740,
    height: 790,
    deviceScaleFactor: 1,
    mobile: true,
    displayFeature: { orientation: "vertical", offset: 360, maskLength: 20 },
  });
}

async function separatePanes(page, first, second) {
  const start = page.locator(first).first();
  const end = page.locator(second).first();
  await expect(start).toBeVisible();
  await expect(end).toBeVisible();
  const left = await start.boundingBox();
  const right = await end.boundingBox();
  expect(left.x + left.width).toBeLessThanOrEqual(360);
  expect(right.x).toBeGreaterThanOrEqual(380);
  return { left, right };
}

test("a dual viewport keeps the sphere and reasoning on opposite sides of the fold", async ({
  page,
}) => {
  await openDualScreen(page, "#/learn/mixture");
  await separatePanes(page, ".study-lab", ".study-content");
  await separatePanes(page, ".sphere-duo", ".study-step");
});

test("a dual viewport keeps each experiment directory link clear of the fold", async ({
  page,
}) => {
  await openDualScreen(page, "#/lab/experiments");
  await separatePanes(page, ".lab-head h1", ".lab-modes");
  await separatePanes(page, ".directory-nav", ".directory-entry");
  await page.locator(".directory-entry .study-links a").first().click();
  await separatePanes(page, ".study-nav", ".study-content");
  await separatePanes(page, ".prediction", ".study-reading");
  await separatePanes(page, ".readout", ".study-step");
});
test("a dual viewport separates the problem and editor around the fold", async ({
  page,
}) => {
  await openDualScreen(page, "#/problem/reverse");
  await expect(page.locator(".cm-lineWrapping")).toBeVisible();
  const { left, right } = await separatePanes(page, ".task", ".coding");
  expect(left.y).toEqual(right.y);
});

test("the hinge stays clear of history, test results and changelog entries", async ({
  page,
}) => {
  await openDualScreen(page, "#/history");
  await separatePanes(page, "h1", ".empty a");
  await page.locator(".empty a").click();
  await separatePanes(page, ".filters", ".listing");
  await page.locator("tbody a").first().click();
  await solve(page);
  await page.locator('nav a[href="#/history"]').click();
  await separatePanes(page, ".history-filters", ".history");
  await page.locator("tbody a").first().click();
  await separatePanes(page, ".snapshot pre", ".snapshot .console");
  await page.locator(".settings-toggle").click();
  await page.locator('dialog a[href="#/changelog"]').click();
  await separatePanes(page, ".changelog time", ".changelog ul");
});
