import { expect, test } from "@playwright/test";

// Headless Chromium normally hides the scrollbars that change the available width.
test.use({ launchOptions: { ignoreDefaultArgs: ["--hide-scrollbars"] } });

function bounds(page, selector) {
  return page.locator(selector).evaluateAll((elements) =>
    elements
      .filter((e) => e.getClientRects().length)
      .map((e) => {
        const { x, y, width, height } = e.getBoundingClientRect();
        return [x, y + scrollY, width, height];
      }),
  );
}

test("search results keep the same problem columns, including an empty list", async ({
  page,
}) => {
  await page.goto("#/problems");
  const search = page.getByRole("searchbox");
  await expect(search).toBeVisible();
  for (const width of [1440, 961, 640, 320]) {
    await page.setViewportSize({ width, height: 844 });
    const initial = await bounds(page, "thead th");
    for (const [query, count] of [
      ["001", 1],
      ["no-such-problem", 0],
    ]) {
      await search.fill(query);
      await expect(page.locator("tbody tr")).toHaveCount(count);
      expect(await bounds(page, "thead th")).toEqual(initial);
    }
    await search.clear();
    await expect(page.locator("tbody tr").nth(1)).toBeVisible();
  }
});
