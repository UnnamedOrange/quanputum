import { expect, test } from "@playwright/test";
import { button, edit } from "./helpers.mjs";

// Headless Chromium normally hides the scrollbars that change the available width.
test.use({ launchOptions: { ignoreDefaultArgs: ["--hide-scrollbars"] } });

const header = "header .brand, header nav a, header .tools > *, header svg";
const history = ".history-filters select, .history th, .history tbody tr";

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

for (const locale of ["zh-CN", "en"]) {
  test.describe(locale, () => {
    test.use({ locale });

    test("the header stays aligned between long pages, short pages and dialogs", async ({
      page,
    }) => {
      await page.goto("#/problems");
      for (const width of [1440, 871, 390, 320]) {
        await page.setViewportSize({ width, height: 844 });
        await expect(page.locator(".filters")).toBeVisible();
        const initial = await bounds(page, header);
        for (const [route, target] of [
          ["history", ".empty h3"],
          ["lab", ".cm-content"],
          ["", ".chapter"],
          ["docs", ".guide"],
          ["problems", ".filters"],
        ]) {
          const link = page.locator(
            `header :is(nav, .tools) a[href="#/${route}"]`,
          );
          await link.click();
          await expect(link).toHaveAttribute("aria-current", "page");
          await expect(page.locator(target).first()).toBeVisible();
          expect(await bounds(page, header), `${route} at ${width}`).toEqual(
            initial,
          );
          if (route === "history" || route === "problems") {
            await page.locator(".settings-toggle").click();
            await expect(page.getByRole("dialog")).toBeVisible();
            expect(await bounds(page, header)).toEqual(initial);
            await page.keyboard.press("Escape");
            await expect(page.getByRole("dialog")).toHaveCount(0);
            expect(await bounds(page, header)).toEqual(initial);
          }
        }
      }
    });
  });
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

test("the queue badge and a longer verdict do not move the navigation or history", async ({
  page,
}) => {
  await page.goto("#/problem/flip");
  await button(page, "Switch to English").click();
  await edit(page, "while True: pass");
  const desktopViewport = page.viewportSize();
  const desktop = await bounds(page, header);
  await page.setViewportSize({ width: 390, height: 844 });
  const mobile = await bounds(page, header);
  await button(page, "Submit").click();
  await expect(page.locator("nav .badge")).toHaveText("1");
  expect(await bounds(page, header)).toEqual(mobile);
  await page.locator('nav a[href="#/history"]').click();
  const result = page.locator("tbody .verdict-code");
  await expect(result).toHaveText("JG");
  expect(await bounds(page, header)).toEqual(mobile);
  const narrow = await bounds(page, history);
  await page.setViewportSize(desktopViewport);
  expect(await bounds(page, header)).toEqual(desktop);
  const wide = await bounds(page, history);
  await expect(result).toHaveText("TLE");
  await expect(page.locator("nav .badge")).toHaveCount(0);
  expect(await bounds(page, header)).toEqual(desktop);
  expect(await bounds(page, history)).toEqual(wide);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await bounds(page, header)).toEqual(mobile);
  expect(await bounds(page, history)).toEqual(narrow);
});

test("a filter with no matching submissions preserves the mobile columns", async ({
  page,
}) => {
  await page.goto("#/problem/flip");
  await edit(page, "while True: pass");
  await button(page, "提交").click();
  await page.locator('nav a[href="#/history"]').click();
  await page.setViewportSize({ width: 375, height: 840 });
  await expect(page.locator("tbody .verdict-code")).toHaveText("JG");
  const columns = await bounds(page, ".history th");
  await page.getByLabel("按结果筛选").selectOption("running");
  await expect(page.locator(".history [role=status]")).toBeVisible();
  expect(await bounds(page, ".history th")).toEqual(columns);
  await button(page, "清除筛选").click();
  await expect(page.locator("tbody .verdict-code")).toHaveText("TLE");
  expect(await bounds(page, ".history th")).toEqual(columns);
});
