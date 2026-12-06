import { test, expect } from '@playwright/test';
import { publicRoutes, hiddenInPublic, base } from '../routes';

for (const r of publicRoutes) {
  test(`route /${r} renders with one h1, title and description`, async ({ page }) => {
    const res = await page.goto(r);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page).toHaveTitle(/Olga Manuilova/);
    expect(await page.locator('meta[name="description"]').getAttribute('content')).toBeTruthy();
    expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toContain(`${base}/`);
  });
}
for (const r of hiddenInPublic) {
  test(`unapproved route /${r} is not published`, async ({ page }) => {
    const res = await page.goto(r);
    expect(res?.status()).toBe(404);
  });
}
test('unknown route shows the 404 page', async ({ page }) => {
  const res = await page.goto('no-such-page/');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Page not found');
});
