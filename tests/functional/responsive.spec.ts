import { test, expect } from '@playwright/test';
import { publicRoutes, widths } from '../routes';

test.describe('no horizontal overflow', () => {
  test.skip(({ isMobile }) => isMobile, 'widths are set explicitly');
  for (const w of widths) {
    test(`at ${w}px on every page`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 });
      const over: string[] = [];
      for (const r of publicRoutes) {
        await page.goto(r);
        const sw = await page.evaluate(() => document.documentElement.scrollWidth);
        if (sw > w) over.push(`/${r} scrollWidth ${sw}`);
      }
      expect(over).toEqual([]);
    });
  }
});

test('mobile menu opens and links work', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('');
  await page.locator('summary', { hasText: 'Menu' }).click();
  await page.locator('.menu').getByRole('link', { name: 'Frameworks' }).click();
  await expect(page).toHaveURL(/frameworks\/$/);
});

test('tap targets in navigation are at least 44px tall', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('');
  const box = await page.locator('summary', { hasText: 'Menu' }).boundingBox();
  expect(box!.height).toBeGreaterThanOrEqual(44);
});
