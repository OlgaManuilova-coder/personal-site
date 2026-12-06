import { test, expect } from '@playwright/test';
import { publicRoutes } from '../routes';
import { existsSync, readFileSync } from 'node:fs';
// Private terms are not stored in git (D-013): .denylist.local locally, PRIVATE_DENYLIST secret in CI.
const privateTerms = [...(existsSync('.denylist.local') ? readFileSync('.denylist.local', 'utf8').split('\n') : []), ...(process.env.PRIVATE_DENYLIST || '').split(',')].map((t) => t.trim()).filter((t) => t && !t.startsWith('#'));

test('public build shows no draft labels, no e-mail and no private names', async ({ page }) => {
  for (const r of publicRoutes) {
    await page.goto(r);
    const text = await page.locator('body').innerText();
    expect(text, r).not.toMatch(/Needs approval|Private preview|\bDraft\b/);
    expect(text, r).not.toMatch(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    for (const t of privateTerms) expect(text.toLowerCase(), r).not.toContain(t.toLowerCase());
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  }
});
test('unapproved videos are not published', async ({ request }) => {
  for (const f of ['media/videos/assured-autonomy.mp4', 'media/videos/agentic-sdlc-learn.mp4']) expect((await request.get(f)).status()).toBe(404);
});
test('provisional hero copy is replaced by approved copy', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('h1')).toHaveText('Quality Engineering for banking, FinTech and AI\u2011native platforms');
});
