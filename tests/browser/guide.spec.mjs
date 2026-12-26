import { expect, test } from "@playwright/test";

test("gate search and formulas work in the programming guide", async ({
  page,
}) => {
  await page.goto("#/docs");
  await expect(page.locator(".guide .equation svg").first()).toBeVisible();
  const search = page.getByRole("searchbox");
  const gates = page.locator(".guide tbody tr");
  await expect(gates.nth(1)).toBeVisible();
  const count = await gates.count();
  await search.fill("swap");
  await expect(gates.first()).toContainText(/swap/);
  expect(await gates.count()).toBeLessThan(count);
  await search.clear();
  await expect(gates).toHaveCount(count);
});
