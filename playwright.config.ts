import { defineConfig, devices } from "@playwright/test";

// End-to-end tests run against the site's test bench (/qa/e2e/<slug>).
// Locally they reuse a running `node scripts/dev-alt.mjs` (port 3100) or start one; in CI they
// start the built site. BK_E2E_URL points them at another server.
const url = process.env.BK_E2E_URL || "http://localhost:3100";

export default defineConfig({
  testDir: "e2e",
  timeout: 60_000,
  expect: { timeout: 10_000, toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: "disabled" } },
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 4,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  snapshotPathTemplate: "{testDir}/__snapshots__/{arg}{ext}",
  use: { baseURL: url, trace: "retain-on-failure" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] }, grepInvert: /@visual/ },
    { name: "firefox", use: { ...devices["Desktop Firefox"] }, grepInvert: /@visual|@chromium-only/ },
    { name: "webkit", use: { ...devices["Desktop Safari"] }, grepInvert: /@visual|@chromium-only/ },
    { name: "visual", use: { ...devices["Desktop Chrome"], deviceScaleFactor: 1 }, grep: /@visual/ },
  ],
  webServer: {
    command: process.env.CI ? "npm run start -w web -- -p 3100" : "node scripts/dev-alt.mjs",
    url,
    reuseExistingServer: true,
    timeout: 240_000,
  },
});
