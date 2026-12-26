import { expect, test } from "@playwright/test";
import { bank } from "../bank.mjs";

test("a direct problem URL, sibling navigation and browser history keep the library selected", async ({
  page,
}) => {
  const active = page.locator('header a[aria-current="page"]');
  const title = page.locator(".statement h2");
  await page.goto("#/problem/" + bank[0].id);
  await expect(active).toHaveAttribute("href", "#/problems");
  await expect(title).toContainText("001");
  await page.locator(`.crumb a[href="#/problem/${bank[1].id}"]`).click();
  await expect(title).toContainText("002");
  await page.locator('header a[href="#/docs"]').click();
  await expect(active).toHaveAttribute("href", "#/docs");
  await page.goBack();
  await expect(active).toHaveAttribute("href", "#/problems");
  await expect(title).toContainText("002");
  await page.goBack();
  await expect(title).toContainText("001");
  await page.goForward();
  await expect(title).toContainText("002");
  await page.reload();
  await expect(title).toContainText("002");
  await expect(active).toHaveAttribute("href", "#/problems");
});

test("bad routes have a working home link", async ({ page }) => {
  for (const hash of [
    "#/problem/no-such-problem",
    "#/problem/flip/extra",
    "#/missing",
  ]) {
    await page.goto(hash);
    await expect(page.locator("main h2")).toHaveText("页面不存在");
    await page.locator('main a[href="#/"]').click();
    await expect(page).toHaveURL(/#\/$/);
    await expect(page.locator("main.wrap.empty")).toHaveCount(0);
  }
});

test("a missing submission keeps the history route and can return to the library", async ({
  page,
}) => {
  await page.goto("#/submission/missing");
  await expect(page.locator('header a[aria-current="page"]')).toHaveAttribute(
    "href",
    "#/history",
  );
  await expect(page.getByText("找不到该记录。")).toBeVisible();
  await page.locator('main a[href="#/problems"]').click();
  await expect(page.locator('header a[aria-current="page"]')).toHaveAttribute(
    "href",
    "#/problems",
  );
  await expect(page.getByRole("searchbox")).toBeVisible();
});
