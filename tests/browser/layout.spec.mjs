import { expect, test } from "@playwright/test";
async function openDualScreen(page, path) {
  await page.setViewportSize({ width: 740, height: 790 });
  await page.goto(path);
  const device = await page.context().newCDPSession(page);
  await device.send("Emulation.setDeviceMetricsOverride", {
    width: 740,
    height: 790,
    deviceScaleFactor: 1,
    mobile: true,
    displayFeature: { orientation: "vertical", offset: 360, maskLength: 20 },
  });
}

async function separatePanes(page, first, second) {
  const start = page.locator(first).first();
  const end = page.locator(second).first();
  await expect(start).toBeVisible();
  await expect(end).toBeVisible();
  const left = await start.boundingBox();
  const right = await end.boundingBox();
  expect(left.x + left.width).toBeLessThanOrEqual(360);
  expect(right.x).toBeGreaterThanOrEqual(380);
  return { left, right };
}

test("a dual viewport separates the problem and editor around the fold", async ({
  page,
}) => {
  await openDualScreen(page, "#/problem/reverse");
  await expect(page.locator(".cm-lineWrapping")).toBeVisible();
  const { left, right } = await separatePanes(page, ".task", ".coding");
  expect(left.y).toEqual(right.y);
});
