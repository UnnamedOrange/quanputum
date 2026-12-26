import { expect, test } from "@playwright/test";
import { button } from "./helpers.mjs";

test("unavailable submission storage leaves the interface usable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "indexedDB", {
      get() {
        throw new DOMException("Storage blocked", "SecurityError");
      },
    });
  });
  await page.goto("#/docs");
  const warning = page.getByRole("alert");
  await expect(warning).toContainText("部分更改仅本次有效");
  await button(page, "Switch to English").click();
  await expect(warning).toContainText("Some changes are temporary");
  await expect(page.getByRole("searchbox")).toBeVisible();
});
