import { expect, test } from "@playwright/test";
import { button } from "./helpers.mjs";

test("language and theme overrides survive reloads and system changes", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("#/");
  const html = page.locator("html");
  const brand = page.locator("header .brand");
  await expect(brand).toHaveText("高不通");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(html).toHaveAttribute("data-theme", "light");
  await button(page, "深色模式").click();
  await button(page, "Switch to English").click();
  await expect(brand).toHaveText("quanputum");
  await page.reload();
  await expect(brand).toHaveText("quanputum");
  await expect(html).toHaveAttribute("lang", "en");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(page).toHaveTitle("quanputum");
});
