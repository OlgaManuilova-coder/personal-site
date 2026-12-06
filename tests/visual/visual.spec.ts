import { test, expect } from '@playwright/test';
test.skip(!!process.env.CI && process.env.VISUAL !== '1', 'baselines are recorded locally; set VISUAL=1 to compare in CI');
const pages = ['', 'about/', 'frameworks/', 'frameworks/assured-autonomy/', 'work-with-me/'];
for (const r of pages) {
  test(`visual /${r || 'home'}`, async ({ page }) => {
    await page.goto(r);
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${(r || 'home').replace(/\/$/, '').replace(/\//g, '-')}.png`, { fullPage: true, animations: 'disabled' });
  });
}
