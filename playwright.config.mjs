import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:4176/quanputum/";

export default defineConfig({
  testDir: "./tests/browser",
  outputDir: "./tmp/playwright",
  workers: 1,
  timeout: 60000,
  forbidOnly: true,
  expect: { timeout: 20000 },
  use: {
    baseURL,
    locale: "zh-CN",
    browserName: "chromium",
    channel: process.env.PLAYWRIGHT_CHANNEL,
    trace: "retain-on-failure",
  },
  webServer: {
    command:
      "npm run build -- --base /quanputum/ && npm run preview -- --host 127.0.0.1 --port 4176 --strictPort --base /quanputum/",
    url: baseURL,
    timeout: 120000,
  },
});
