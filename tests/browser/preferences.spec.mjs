import { expect, test } from "@playwright/test";
import { button } from "./helpers.mjs";

test("settings share preferences between the dialog and the settings page", async ({
  page,
}) => {
  await page.goto("#/docs");
  await button(page, "设置").click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByLabel("字号").selectOption("18");
  await dialog.getByRole("switch").check();
  await dialog.getByLabel("语言").selectOption("en");
  await expect(dialog).toHaveAccessibleName("Settings");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(page).toHaveURL(/#\/docs$/);
  await page.goto("#/settings");
  await page.reload();
  await expect(page.getByLabel("Font size")).toHaveValue("18");
  await expect(page.getByRole("switch")).toBeChecked();
  await button(page, "Settings").click();
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();
});
