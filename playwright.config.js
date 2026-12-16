const fs = require('fs');
const { defineConfig, devices } = require('@playwright/test');

// Windows: Playwright's Firefox does not start from a user folder with a space in its
// name ("side-by-side configuration is incorrect"). A copy in a plain path does.
const FIREFOX_COPY = 'C:\\Users\\Public\\pw-firefox\\firefox.exe';
const firefoxPath = fs.existsSync(FIREFOX_COPY) ? FIREFOX_COPY : undefined;

module.exports = defineConfig({
  testDir: './tests',
  // The default colour threshold (0.2) let a pink cart background pass as "same as white".
  expect: { toHaveScreenshot: { threshold: 0.05 } },
  // One worker: the CRUD test adds a product for a moment, and a test running
  // beside it would then see four products instead of three.
  workers: 1,
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: 'http://127.0.0.1:3000',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  },
  reporter: [['html', { open: 'never' }], ['list']],
  webServer: {
    command: 'node server.js',
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: !process.env.CI
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], launchOptions: { executablePath: firefoxPath } } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ]
});
