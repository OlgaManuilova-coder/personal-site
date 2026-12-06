import { test, expect } from '@playwright/test';
import { previewRoutes, base } from '../routes';
for (const r of previewRoutes) {
  test(`template /${r} renders with one h1, title, description and canonical`, async ({ page }) => {
    const res = await page.goto(r);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page).toHaveTitle(/Olga Manuilova/);
    expect(await page.locator('meta[name="description"]').getAttribute('content')).toBeTruthy();
    expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toContain(`${base}/`);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/); // preview is never indexed
  });
}
test('unknown route shows the 404 page', async ({ page }) => {
  const res = await page.goto('no-such-page/');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Page not found');
});
test('home JSON-LD describes a professional identity, not a current job', async ({ page }) => {
  await page.goto('');
  const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
  expect(ld['@type']).toBe('Person');
  expect(ld.jobTitle).toBeUndefined();
  expect(ld.worksFor).toBeUndefined();
  expect(ld.hasOccupation.name).toBe('VP-Level Quality Engineering & AI Transformation Executive'); // owner brief v3 §5
});
