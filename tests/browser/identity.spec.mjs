import { expect, test } from "@playwright/test";

for (const [locale, language, title] of [
  ["zh-CN", "zh-CN", "高不通"],
  ["en-GB", "en", "quanputum"],
]) {
  test.describe(locale, () => {
    test.use({ locale });
    test("the title and document language match the visitor's language", async ({
      page,
      baseURL,
    }) => {
      await page.goto("#/");
      await expect(page).toHaveTitle(title);
      await expect(page.locator("html")).toHaveAttribute("lang", language);
      const icon = page.locator('link[rel="icon"]');
      const href = await icon.evaluate((link) => link.href);
      expect(href).toBe(new URL("quanputum-hands.svg", baseURL).href);
      expect((await page.request.get(href)).ok()).toBe(true);
    });
  });
}
