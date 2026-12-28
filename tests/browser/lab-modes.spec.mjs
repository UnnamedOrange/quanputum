import { expect, test } from "@playwright/test";
import { button, edit } from "./helpers.mjs";

async function geometry(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    window.scrollTo(0, 0);
  });
  return page
    .locator(".lab-head,.lab-modes,.lab-rail:visible")
    .evaluateAll((elements) =>
      elements.map((el) => {
        const { x, y, width } = el.getBoundingClientRect();
        return { x, y, width };
      }),
    );
}
test("guided and freeform experiments share one shell at each breakpoint", async ({
  page,
}) => {
  for (const width of [320, 850, 1380]) {
    await page.setViewportSize({ width, height: 960 });
    await page.goto("#/learn/flip");
    await expect(page.locator(".first-gates")).toBeVisible();
    const guided = await geometry(page);
    expect(guided).toHaveLength(3);
    const modes = page.locator(".lab-modes a");
    await modes.last().click();
    await expect(page.locator(".lab-register")).toBeVisible();
    await expect(modes.last()).toHaveAttribute("aria-current", "page");
    expect(await geometry(page)).toEqual(guided);
    await modes.first().click();
    await expect(page.locator(".first-gates")).toBeVisible();
    await expect(modes.first()).toHaveAttribute("aria-current", "page");
    expect(await geometry(page)).toEqual(guided);
  }
});

test("a copy includes the starting state, preserves the trial and protects both drafts", async ({
  page,
}) => {
  const editor = page.locator(".cm-content");
  await page.goto("#/lab");
  await edit(page, "# freeform");
  await page.goto("#/learn/flip");
  const demo = page.locator(".first-gates");
  const modes = page.locator(".lab-modes a");
  await button(demo, "1").click();
  await button(demo, "运行一次").click();
  const transfer = button(page, "在自由实验中打开");
  await transfer.click();
  await expect(page).toHaveURL("#/lab/edit-flip");
  await expect(page.locator(".lab-register select")).toHaveValue("1");
  await expect(editor).toContainText(/qc\.x\(0\).*qc\.x\(0\)/s);
  await edit(page, "# modified experiment");
  const guided = page.locator(".lab-modes a").first();
  await guided.click();
  await expect(
    demo.locator(".first-outcome[aria-current=true] strong"),
  ).toHaveText("0");
  await expect(button(demo, "1")).toHaveAttribute("aria-pressed", "true");
  await modes.last().click();
  await expect(page).toHaveURL("#/lab/edit-flip");
  await expect(editor).toHaveText("# modified experiment");
  await guided.click();
  await button(demo, "0").click();
  await transfer.click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL("#/learn/flip");
  await transfer.click();
  await page.getByRole("link", { name: "打开已有副本" }).click();
  await expect(editor).toHaveText("# modified experiment");
  await guided.click();
  await transfer.click();
  await button(page, "重新载入").click();
  await expect(editor).toContainText("qc.x(0)");
  expect((await editor.innerText()).match(/qc\.x\(0\)/g)).toHaveLength(1);
  await page.locator(".lab-copies select").selectOption("#/lab");
  await expect(editor).toHaveText("# freeform");
});
