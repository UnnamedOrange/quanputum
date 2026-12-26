import { expect, test } from "@playwright/test";
import { button } from "./helpers.mjs";

test.use({ timezoneId: "America/Los_Angeles" });

test("the changelog opens from settings and the footer with localised calendar dates", async ({
  page,
}) => {
  await page.goto("#/problems");
  await button(page, "设置").click();
  await page.locator('dialog a[href="#/changelog"]').click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.locator("h1")).toHaveText("更新日志");
  const times = page.locator(".changelog time");
  const dates = await times.evaluateAll((items) =>
    items.map((item) => item.dateTime),
  );
  expect(dates.length).toBeGreaterThan(0);
  expect(dates).toEqual([...dates].sort().reverse());
  const titles = await page.locator(".changelog h3").allTextContents();
  await button(page, "Switch to English").click();
  await expect(page.locator("h1")).toHaveText("Changelog");
  expect(await page.locator(".changelog h3").allTextContents()).not.toEqual(
    titles,
  );
  await expect(times).toHaveText(
    dates.map((date) =>
      new Date(date).toLocaleDateString("en-GB", {
        timeZone: "UTC",
        dateStyle: "long",
      }),
    ),
  );
  await page.setViewportSize({ width: 320, height: 780 });
  await page.locator('.changelog a[href="#/settings"]').first().click();
  await expect(page.locator(".settings-page")).toBeVisible();
  await page.locator('footer a[href="#/changelog"]').click();
  await expect(page.locator(".changelog")).toBeVisible();
  await button(page, "Settings").click();
  await page.locator('dialog a[href="#/changelog"]').click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.locator("h1")).toHaveText("Changelog");
});
