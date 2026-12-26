import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { button, edit, solve } from "./helpers.mjs";

async function download(page) {
  const waiting = page.waitForEvent("download");
  await page.locator(".backup-actions button").last().click();
  const file = await waiting;
  return JSON.parse(await readFile(await file.path(), "utf8"));
}
async function load(page, data) {
  await page.locator('input[type="file"]').setInputFiles({
    name: "quanputum.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(data)),
  });
}
async function apply(page) {
  await page.locator(".preview-actions .primary").click();
  await expect(page.locator(".backup-notice.success")).toBeVisible();
}
test("round trip settings, drafts and per-case history across profiles", async ({
  page,
  browser,
}) => {
  await page.goto("#/problem/flip");
  await solve(page);
  await page.locator(".tabs .star").click();
  await button(page, "设置").click();
  await button(page, "深色").click();
  await page.locator("dialog .setting select").last().selectOption("18");
  await page.getByRole("switch").click();
  const backup = await download(page);
  expect(backup.drafts).toHaveLength(1);
  expect(backup.solved).toEqual(["flip"]);
  expect(backup.stars).toEqual(["flip"]);
  expect(backup.submissions[0].cases).toHaveLength(3);
  const other = await browser.newPage({ locale: "en-US" });
  try {
    await other.goto(new URL("#/settings", page.url()).href);
    await load(other, { format: "invalid" });
    await expect(other.locator(".backup-notice.danger")).toBeVisible();
    await load(other, backup);
    await apply(other);
    await other.reload();
    await load(other, backup);
    await apply(other);
    const restored = await download(other);
    expect({ ...restored, createdAt: backup.createdAt }).toEqual(backup);
    await expect(other).toHaveTitle("高不通");
    await other.locator('header nav a[href="#/history"]').click();
    await expect(other.locator("tbody .verdict-code")).toHaveText(["AC"]);
  } finally {
    await other.close();
  }
  await page.keyboard.press("Escape");
  await expect(page.locator(".cm-editor")).toHaveCSS("font-size", "18px");
  await edit(page, "print('new')");
  await button(page, "设置").click();
  await load(page, backup);
  await expect(page.locator(".conflicts")).toBeVisible();
  await apply(page);
  await page.keyboard.press("Escape");
  await expect(page.locator(".cm-content")).toHaveText("print('new')");
  await button(page, "设置").click();
  await load(page, backup);
  await page.locator(".conflicts select").selectOption("incoming");
  await apply(page);
  await page.keyboard.press("Escape");
  await expect(page.locator(".cm-content")).toContainText("qc.x(0)");
});

test("completed experiments merge independently from problem progress and drafts", async ({
  page,
}) => {
  await page.goto("#/learn/readout");
  await page.locator(".study-step .primary").click();
  await expect(page).toHaveURL("#/learn/flip");
  await button(page, "设置").click();
  const backup = await download(page);
  expect(backup.studies).toEqual(["readout"]);
  const incoming = { ...backup, studies: ["readout", "flip"] };
  await load(page, incoming);
  await page.getByRole("checkbox", { name: /已完成实验/ }).uncheck();
  await apply(page);
  expect((await download(page)).studies).toEqual(["readout"]);
  await load(page, incoming);
  await apply(page);
  const result = await download(page);
  expect(result.studies).toEqual(["readout", "flip"]);
  expect(result.solved).toEqual([]);
  await page.keyboard.press("Escape");
  await page.goto("#/lab/experiments");
  await expect(page.locator(".directory-resume .primary")).toHaveAttribute(
    "href",
    "#/learn/wires",
  );
});

test("a copied circuit opens with its original preparation and width after transfer", async ({
  page,
  browser,
}) => {
  await page.goto("#/learn/wires");
  await button(page, "X(q2)").click();
  await button(page, "在自由实验中打开").click();
  await expect(page.locator(".lab-register select")).toHaveValue("3");
  await expect(page.locator(".cm-content")).toContainText("qc.x(2)");
  await edit(page, "# saved changes");
  await button(page, "设置").click();
  const backup = await download(page);
  expect(backup.drafts).toHaveLength(1);
  expect(backup.drafts[0].lab.initial).toContain("qc.x(2)");
  const other = await browser.newPage({ locale: "zh-CN" });
  try {
    await other.goto(new URL("#/settings", page.url()).href);
    await load(other, backup);
    await apply(other);
    await other.goto(new URL("#/lab", page.url()).href);
    await other.locator(".lab-copies select").selectOption("#/lab/edit-wires");
    await expect(other.locator(".lab-register select")).toHaveValue("3");
    await expect(other.locator(".cm-content")).toHaveText("# saved changes");
    await button(other, "重置代码").click();
    await other.locator("dialog .primary").click();
    await expect(other.locator(".cm-content")).toContainText("qc.x(2)");
  } finally {
    await other.close();
  }
});
