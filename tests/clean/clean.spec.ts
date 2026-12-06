import { test, expect } from '@playwright/test';
import { previewRoutes } from '../routes';
// The clean private preview renders the intended visitor experience. Review notes are not rendered at all
// (not hidden with CSS), placeholder templates are absent, and the build is never indexed.
const cleanRoutes = previewRoutes.filter((r) => !r.startsWith('my-journey') && !r.startsWith('books'));
test('no review labels, open questions or placeholder text on any page', async ({ page }) => {
  for (const r of cleanRoutes) {
    const res = await page.goto(r);
    expect(res?.status(), `/${r}`).toBe(200);
    const html = await page.content();
    expect(html, r).not.toMatch(/draft-flag|class="gaps"|Owner input needed|Owner text to come|Editorial review|Source verified|Editorial draft/);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  }
});
test('placeholder-only sections are not built in the clean preview', async ({ page }) => {
  for (const r of ['my-journey/', 'books/']) expect((await page.goto(r))?.status(), r).toBe(404);
});
test('roles without verified dates show no dates and no review flag', async ({ page }) => {
  await page.goto('career/deutsche-bank/');
  const meta = (await page.locator('.meta').textContent()) ?? '';
  expect(meta).not.toMatch(/\b(19|20)\d\d\b/);
  expect(meta).not.toMatch(/confirm/i);
  await expect(page.locator('h1')).toContainText('Deutsche Bank');
  expect(await page.content()).not.toMatch(/Luxoft/);
});
