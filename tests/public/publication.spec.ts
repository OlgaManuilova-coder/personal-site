import { test, expect } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { previewRoutes } from '../routes';
// Private terms are not stored in git (D-013): .denylist.local locally, PRIVATE_DENYLIST secret in CI.
const privateTerms = [...(existsSync('.denylist.local') ? readFileSync('.denylist.local', 'utf8').split('\n') : []), ...(process.env.PRIVATE_DENYLIST || '').split(',')].map((t) => t.trim()).filter((t) => t && !t.startsWith('#'));
const identityApproved = /identityStatus: '(APPROVED|PUBLISHED)'/.test(readFileSync('src/data/site.ts', 'utf8'));

test('home is a neutral holding page while the identity is not approved', async ({ page }) => {
  test.skip(identityApproved, 'identity approved: the public home is the real home page');
  const res = await page.goto('');
  expect(res?.status()).toBe(200);
  await expect(page.locator('h1')).toHaveText('Website in preparation');
  const text = await page.locator('body').innerText();
  expect(text).not.toContain('Olga');
  expect(text).not.toContain('Manuilova');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
});

test('no unapproved page is published', async ({ page }) => {
  for (const r of previewRoutes.filter((r) => r !== '')) {
    const res = await page.goto(r);
    expect(res?.status(), `/${r}`).toBe(404);
  }
});

test('no labels, e-mail, private terms or videos in the public build', async ({ page, request }) => {
  for (const r of ['', 'no-such-page/']) {
    await page.goto(r);
    const text = await page.locator('body').innerText();
    expect(text).not.toMatch(/Editorial draft|Source verified|Owner reviewed|Owner input needed|Private preview/);
    expect(text).not.toMatch(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    for (const t of privateTerms) expect(text.toLowerCase()).not.toContain(t.toLowerCase());
  }
  for (const f of ['media/videos/assured-autonomy.mp4', 'media/videos/agentic-sdlc-learn.mp4', 'media/brand/og.png']) expect((await request.get(f)).status(), f).toBe(404);
});
