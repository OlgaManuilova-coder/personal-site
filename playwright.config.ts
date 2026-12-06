import { defineConfig, devices } from '@playwright/test';
const preview = process.env.TEST_PREVIEW === '1';
const port = preview ? 4322 : 4321;
const base = (process.env.BASE_PATH ?? '/olga-manuilova').replace(/\/$/, '');
export default defineConfig({
  testDir: './tests',
  testIgnore: process.env.TEST_PREVIEW === '1' ? ['**/functional/**', '**/accessibility/**', '**/visual/**', '**/content/**'] : [],
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.02 } },
  snapshotPathTemplate: '{testDir}/visual/__screenshots__/{arg}-{projectName}{ext}',
  use: { launchOptions: process.env.PW_CHROME ? { executablePath: process.env.PW_CHROME } : {}, baseURL: `http://localhost:${port}${base}/`, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `node scripts/serve.mjs ${preview ? 'dist-preview' : 'dist'} ${port}`,
    port, reuseExistingServer: !process.env.CI, timeout: 60_000,
  },
});
