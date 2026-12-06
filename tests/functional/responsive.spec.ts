import { test, expect } from '@playwright/test';
import { previewRoutes, widths } from '../routes';
test.describe('no horizontal overflow', () => {
  test.skip(({ isMobile }) => isMobile, 'widths are set explicitly');
  for (const w of widths) {
    test(`at ${w}px on every template`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 });
      const over: string[] = [];
      for (const r of previewRoutes) {
        await page.goto(r);
        const sw = await page.evaluate(() => document.documentElement.scrollWidth);
        if (sw > w) over.push(`/${r} scrollWidth ${sw}`);
      }
      expect(over).toEqual([]);
    });
  }
});
test('mobile menu opens, shows groups and links work', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('');
  await page.locator('.menu summary').click();
  await expect(page.locator('.menu .gl', { hasText: 'Profile' })).toBeVisible();
  await page.locator('.menu .panel').getByRole('link', { name: 'Career & Impact' }).click();
  await expect(page).toHaveURL(/career\/$/);
});
test('tap targets in navigation are at least 44px tall', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('');
  expect((await page.locator('.menu summary').boundingBox())!.height).toBeGreaterThanOrEqual(44);
});
