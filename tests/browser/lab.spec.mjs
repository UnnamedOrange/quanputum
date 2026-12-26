import { expect, test } from "@playwright/test";
import { button } from "./helpers.mjs";

test("the lab simulates a Bell pair independently of submissions", async ({
  page,
}) => {
  await page.goto("#/lab");
  await expect(page.locator(".cm-content")).toBeVisible();
  await button(page, "运行").click();
  const states = page.locator(".state-grid tbody tr");
  await expect(states).toHaveCount(2);
  await expect(states.first()).toContainText("00");
  await expect(states.last()).toContainText("11");
  await expect(states.first()).toContainText("50%");
  await expect(states.last()).toContainText("50%");
  await expect(page.locator(".submission-title")).toHaveCount(0);
});

test("the lab follows each local state through entanglement", async ({
  page,
}) => {
  await page.goto("#/lab");
  await button(page, "运行").click();
  const local = page.locator(".trace-qubit");
  await local.locator("summary").click();
  const density = local.locator(".density-matrix span");
  await expect(density).toHaveText(["0.5", "0", "0", "0.5"]);
  await button(page, "上一步").click();
  await expect(density).toHaveText(["0.5", "0.5", "0.5", "0.5"]);
  await local.locator("select").selectOption("1");
  await expect(density).toHaveText(["1", "0", "0", "0"]);
  await button(page, "下一步").click();
  await expect(density).toHaveText(["0.5", "0", "0", "0.5"]);
  await expect(page.locator(".state-grid tbody tr")).toHaveCount(2);
});
