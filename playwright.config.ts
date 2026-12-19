import { defineConfig, devices } from "@playwright/test";

// Browser tests run against the real Cloudflare build (`npm run preview`),
// not the Next.js dev server, so they test what visitors actually get.
const chrome = process.env.CHROME_PATH ? { launchOptions: { executablePath: process.env.CHROME_PATH } } : {};

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: "http://127.0.0.1:8787",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 }, ...chrome } },
    { name: "phone", use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 }, ...chrome } },
  ],
  webServer: {
    command: "npm run preview -- --port 8787 --ip 127.0.0.1",
    url: "http://127.0.0.1:8787",
    reuseExistingServer: !process.env.CI,
    timeout: 600_000,
  },
});
