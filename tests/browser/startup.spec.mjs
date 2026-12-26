import { expect, test } from "@playwright/test";

test("the application boots from the deployment subdirectory", async ({
  page,
  baseURL,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const response = await page.goto("#/");
  expect(response.ok()).toBe(true);
  await expect(page.locator("#root > *").first()).toBeAttached();
  const modules = await page
    .locator('script[type="module"][src]')
    .evaluateAll((scripts) => scripts.map((script) => script.src));
  expect(modules.length).toBeGreaterThan(0);
  for (const url of modules) expect(url.startsWith(baseURL)).toBe(true);
  expect(errors).toEqual([]);
});
