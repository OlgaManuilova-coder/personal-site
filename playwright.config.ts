import { defineConfig, devices } from '@playwright/test';
const base = (process.env.BASE_PATH ?? '/olga-manuilova').replace(/\/$/, '');
const launchOptions = process.env.PW_CHROME ? { executablePath: process.env.PW_CHROME } : {};
const PUBLIC = 4321, PREVIEW = 4322, CLEAN = 4323;
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.02 } },
  snapshotPathTemplate: '{testDir}/visual/__screenshots__/{arg}-{projectName}{ext}',
  use: { trace: 'retain-on-failure', launchOptions },
  projects: [
    // Public build: publication safety only.
    { name: 'public', testMatch: /public\/.*\.spec\.ts/, use: { ...devices['Desktop Chrome'], baseURL: `http://localhost:${PUBLIC}${base}/` } },
    // Preview build: every template, journeys, responsive, accessibility, visual.
    // Clean private preview: the visitor experience, without review notes.
    { name: 'clean', testMatch: /clean\/.*\.spec\.ts/, use: { ...devices['Desktop Chrome'], baseURL: `http://localhost:${CLEAN}${base}/` } },
    { name: 'desktop', testIgnore: /(public|clean)\//, use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, baseURL: `http://localhost:${PREVIEW}${base}/` } },
    { name: 'mobile', testIgnore: /(public|clean)\//, use: { ...devices['Pixel 7'], baseURL: `http://localhost:${PREVIEW}${base}/` } },
  ],
  webServer: [
    { command: `node scripts/serve.mjs dist ${PUBLIC}`, port: PUBLIC, reuseExistingServer: !process.env.CI },
    { command: `node scripts/serve.mjs dist-preview ${PREVIEW}`, port: PREVIEW, reuseExistingServer: !process.env.CI },
    { command: `node scripts/serve.mjs dist-clean ${CLEAN}`, port: CLEAN, reuseExistingServer: !process.env.CI },
  ],
});
