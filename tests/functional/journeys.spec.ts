import { test, expect } from '@playwright/test';
import { base } from '../routes';

test.describe('visitor journeys', () => {
  test('A: recruiter goes from home to career and LinkedIn', async ({ page, isMobile }) => {
    await page.goto('');
    await expect(page.getByText('years in Software Quality & Engineering')).toBeVisible();
    if (isMobile) await page.locator('summary', { hasText: 'Menu' }).click();
    await page.getByRole('link', { name: 'About', exact: true }).first().click();
    await expect(page.getByRole('heading', { name: 'Career' })).toBeVisible();
    await expect(page.getByText('VP of QA Engineering')).toBeVisible();
    await expect(page.locator('a[href*="linkedin.com/in/"]').first()).toBeVisible();
  });
  test('B: executive understands the three frameworks and how they relate', async ({ page }) => {
    await page.goto('frameworks/');
    for (const n of ['Agentic QA', 'Agentic SDLC', 'Assured Autonomy']) await expect(page.getByRole('heading', { name: n }).first()).toBeVisible();
    await expect(page.getByText('evidence package').first()).toBeVisible();
  });
  test('C: framework page explains problem, audience and access', async ({ page }) => {
    await page.goto('');
    await page.getByRole('link', { name: 'Explore Assured Autonomy' }).click();
    await expect(page).toHaveURL(/frameworks\/assured-autonomy\/$/);
    for (const h of ['What it is', 'The problem', 'Who it is for', 'Capabilities', 'Editions and access']) await expect(page.getByRole('heading', { name: h })).toBeVisible();
    await expect(page.getByText('Not open source')).toBeVisible();
  });
  test('D: practitioner finds the open editions', async ({ page }) => {
    await page.goto('resources/');
    const gh = page.locator('a[href^="https://github.com/OlgaManuilova-coder/agentic-"]');
    await expect(gh).toHaveCount(2);
  });
  test('E: work-with-me offers a contact route', async ({ page }) => {
    await page.goto('work-with-me/');
    await expect(page.getByRole('link', { name: 'Message me on LinkedIn' })).toHaveAttribute('href', /linkedin\.com\/in\//);
  });
  test('F: navigation lists only sections with content', async ({ page, isMobile }) => {
    await page.goto('');
    if (isMobile) await page.locator('summary', { hasText: 'Menu' }).click();
    const nav = page.getByRole('navigation', { name: 'Main' });
    for (const l of ['About', 'Frameworks', 'Resources', 'Work With Me']) await expect(nav.getByRole('link', { name: l, exact: true }).first()).toBeVisible();
    for (const l of ['Academy', 'Insights']) await expect(nav.getByRole('link', { name: l, exact: true })).toHaveCount(0);
  });
  test('G: keyboard user can skip to content', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard journey runs on desktop');
    await page.goto('');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });
});

test('all internal links on every page resolve', async ({ page, request }) => {
  const seen = new Set<string>(); const queue = ['']; const bad: string[] = [];
  while (queue.length) {
    const r = queue.shift()!; if (seen.has(r)) continue; seen.add(r);
    const res = await page.goto(r); if (!res || res.status() !== 200) { bad.push(r); continue; }
    const hrefs = await page.locator(`a[href^="${base}/"], [src^="${base}/"]`).evaluateAll((els) => els.map((e) => e.getAttribute('href') || e.getAttribute('src')!));
    for (const h of hrefs) {
      const rel = h.slice(base.length + 1).split('#')[0];
      if (rel.endsWith('/') || rel === '') queue.push(rel);
      else if ((await request.get(rel)).status() !== 200) bad.push(h);
    }
  }
  expect(bad).toEqual([]);
  expect(seen.size).toBeGreaterThanOrEqual(8);
});
