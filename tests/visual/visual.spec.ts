import { test, expect } from '@playwright/test';
import { keyRoutes } from '../routes';
test.skip(!!process.env.CI && process.env.VISUAL !== '1', 'baselines are recorded locally; set VISUAL=1 to compare in CI');
for (const r of keyRoutes) {
  test(`visual /${r || 'home'}`, async ({ page }) => {
    await page.goto(r);
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${(r || 'home').replace(/\/$/, '').replace(/\//g, '-')}.png`, { fullPage: true, animations: 'disabled' });
  });
}
