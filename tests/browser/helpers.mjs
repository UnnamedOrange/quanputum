import { expect } from "@playwright/test";
export const button = (page, name) =>
  page.getByRole("button", { name, exact: true });

export async function edit(page, code) {
  const editor = page.locator(".cm-content");
  await editor.click();
  await editor.press("ControlOrMeta+a");
  await page.keyboard.insertText(code);
}

export async function submit(page, expected) {
  await button(page, "提交").click();
  if (expected)
    await expect(page.locator(".console-title .verdict-code")).toHaveText(
      expected,
    );
}
export async function solve(page) {
  await button(page, "解析").click();
  await button(page, "载入编辑器").click();
  await submit(page, "AC");
}
