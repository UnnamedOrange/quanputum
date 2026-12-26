import { expect, test } from "@playwright/test";
import { button, edit, solve, submit } from "./helpers.mjs";

test("the first failed input is selected, even if the other cases pass", async ({
  page,
}) => {
  await page.goto("#/problem/flip");
  await edit(
    page,
    "from qiskit import QuantumCircuit\ndef solve(n):\n    qc=QuantumCircuit(n)\n    qc.y(0)\n    return qc",
  );
  await submit(page, "WA");
  await expect(page.locator(".case-list button b")).toHaveText([
    "AC",
    "AC",
    "WA",
  ]);
  await expect(page.locator(".case-list [aria-pressed=true]")).toContainText(
    "#3",
  );
  await expect(page.locator(".case-info")).toContainText("保真度 0");
  await page.locator(".result-links a").click();
  await page.reload();
  await expect(page.locator(".case-list [aria-pressed=true]")).toContainText(
    "#3",
  );
  await page.locator(".case-list button").first().click();
  await expect(page.locator(".case-info .verdict-code")).toHaveText("AC");
});

test("student errors and timeouts are distinct in both languages", async ({
  page,
}) => {
  await page.goto("#/problem/flip");
  const failures = [
    ["CE", "def solve(n)\n    pass"],
    ["RE", "def solve(n):\n    return 1 / 0"],
    ["OLE", "print('x'*8193)"],
    ["TLE", "while True: pass"],
  ];
  for (const [code, source] of failures) {
    await edit(page, source);
    await submit(page, code);
    await expect(page.locator(".case-list button b")).toHaveText([
      code,
      code,
      code,
    ]);
    if (code === "CE") {
      await page.locator(".case-info pre button").click();
      await expect(page.locator(".cm-activeLine")).toHaveText("def solve(n)");
    }
  }
  await page.goto("#/history");
  await expect(page.locator("tbody .verdict-code")).toHaveText([
    "TLE",
    "OLE",
    "RE",
    "CE",
  ]);
  await page.getByLabel("按结果筛选").selectOption("timeout");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await page.locator("tbody a").click();
  await page.locator(".lang").click();
  await expect(page).toHaveTitle("quanputum");
  await expect(page.locator(".case-info pre")).toContainText(
    "Time limit exceeded",
  );
});

test("queued jobs can be cancelled without cancelling the running job", async ({
  page,
}) => {
  await page.goto("#/problem/flip");
  await edit(page, "while True: pass");
  await submit(page);
  await submit(page, "WJ");
  await button(page, "取消评测").click();
  await expect(page.locator(".console-title .verdict-code")).toHaveText("CAN");
  await page.locator("nav a").last().click();
  await expect(page.locator("tbody .verdict-code")).toHaveText(["CAN", "TLE"]);
});

test("a submission survives navigation and restores code and case details", async ({
  page,
}) => {
  await page.goto("#/problem/ghz");
  await button(page, "解析").click();
  await button(page, "载入编辑器").click();
  await submit(page);
  await page.locator("nav a").last().click();
  await expect(page.locator("tbody .verdict-code")).toHaveText("AC");
  await page.reload();
  await page.locator("tbody a").click();
  const current = page.locator('header a[aria-current="page"]');
  await expect(current).toHaveAttribute("href", "#/history");
  await expect(page).toHaveURL(/#\/submission\/[\da-f-]+$/i);
  await page.reload();
  await expect(current).toHaveAttribute("href", "#/history");
  await expect(page.locator(".case-list button")).toHaveCount(3);
  await button(page, "恢复此版本").click();
  await button(page, "恢复").click();
  await expect(page.locator(".cm-content")).toContainText("qc.cx");
  await expect(current).toHaveAttribute("href", "#/problems");
});

test("reading and sampling a circuit leaves the verdict unchanged", async ({
  page,
}) => {
  await page.goto("#/problem/flip");
  await solve(page);
  await button(page, "上一步").click();
  await expect(page.locator(".step")).toContainText("输入态");
  await button(page, "下一步").click();
  await button(page, "采样").click();
  await expect(page.locator(".state-grid td").last()).toHaveText("1024");
  await expect(page.locator(".console-title .verdict-code")).toHaveText("AC");
});
test("the submit shortcut restores the matching answer after a reload", async ({
  page,
}) => {
  await page.goto("#/problem/flip");
  await button(page, "解析").click();
  await button(page, "载入编辑器").click();
  await page.locator(".cm-content").press("ControlOrMeta+Shift+Enter");
  await expect(page.locator(".console-title .verdict-code")).toHaveText("AC");
  await page.reload();
  await expect(page.locator(".console-title .verdict-code")).toHaveText("AC");
});
