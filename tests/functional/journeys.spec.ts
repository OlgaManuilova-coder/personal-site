import { test, expect, type Page } from '@playwright/test';
import { base } from '../routes';

async function nav(page: Page, isMobile: boolean, group: string | null, link: string) {
  if (isMobile) {
    await page.locator('.menu summary').click();
    await page.locator('.menu .panel').getByRole('link', { name: link, exact: true }).click();
  } else {
    if (group) await page.locator('.dd summary', { hasText: group }).click();
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: link, exact: true }).first().click();
  }
}

test.describe('visitor journeys', () => {
  test('A: executive identity comes before areas of expertise', async ({ page }) => {
    await page.goto('');
    await expect(page.locator('h1')).toHaveText('Olga Manuilova');
    await expect(page.locator('.hero .title')).toHaveText('VP-Level Quality Engineering & AI Transformation Executive');
    expect(((await page.locator('.hero .spec').textContent()) ?? '').replace(/\u00a0/g, ' ')).toBe('AI-Native Banking · Agentic Engineering · AI Assurance');
    // Rendered with non-breaking hyphen and spaces for clean line breaks; the words must match brief v3 §6 exactly.
    const heroText = (await page.locator('.hero').innerText()).replace(/\u2011/g, '-').replace(/\u00a0/g, ' ');
    expect(heroText).toContain('Former VP of QA Engineering at Freedom Broker Global Markets, part of Nasdaq-listed Freedom Holding Corp.');
    await expect(page.locator('.hero .loc')).toContainText('Dubai, UAE · Global');
    await expect(page.locator('.hero').getByRole('link', { name: 'Executive Profile' })).toBeVisible();
    await expect(page.locator('.hero').getByRole('link', { name: 'Explore Frameworks' })).toBeVisible();
    // Brief v3 §5: the VP-level title is the large line under the name, not a small label
    const size = async (sel: string) => parseFloat(await page.locator(sel).evaluate((e) => getComputedStyle(e).fontSize));
    expect(await size('.hero .title')).toBeGreaterThan(1.6 * (await size('.hero .spec')));
    // No empty photo frame or monogram placeholder without an approved portrait or photograph
    await expect(page.locator('.hero .ph')).toHaveCount(0);
    // A photo is rendered only from a configured, visible image file; never an empty frame
    for (const img of await page.locator('.hero .bg img').all()) expect(await img.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
    // Executive record before the framework portfolio (brief v3 §10)
    const ids = await page.locator('main h2').evaluateAll((hs) => hs.map((h) => h.id));
    expect(ids.indexOf('track')).toBeLessThan(ids.indexOf('impact'));
    expect(ids.indexOf('impact')).toBeLessThan(ids.indexOf('fw'));
    for (const p of ['Executive Leadership & Transformation', 'AI-Native Banking & Regulated Technology', 'Engineering Frameworks & Intellectual Property', 'Research, Thought Leadership & Education'])
      await expect(page.locator('.areas')).toContainText(p);
    await expect(page.getByText('Four pillars')).toHaveCount(0);
  });
  test('B: recruiter goes Profile → Career → Freedom case', async ({ page, isMobile }) => {
    await page.goto('');
    await nav(page, isMobile, 'Profile', 'Career & Impact');
    await expect(page).toHaveURL(/career\/$/);
    await page.getByRole('link', { name: 'Freedom Broker Global Markets', exact: true }).click();
    await expect(page.locator('h1')).toContainText('Freedom Broker Global Markets');
    for (const h of ['Context and mandate', 'The transformation', 'Initiatives', 'Outcomes']) await expect(page.getByRole('heading', { name: h, exact: true })).toBeVisible();
    await expect(page.getByText('35 → 75 engineers', { exact: false }).first()).toBeVisible();
  });
  test('C: Deutsche Bank is its own career entry, not hidden in "Earlier career"', async ({ page }) => {
    await page.goto('career/');
    await expect(page.getByRole('link', { name: 'Deutsche Bank', exact: true })).toBeVisible();
    await expect(page.getByText('Earlier career', { exact: true })).toHaveCount(0);
    await page.goto('career/deutsche-bank/');
    await expect(page.locator('.meta')).toContainText('Dates to be confirmed'); // review build flags undated roles
  });
  test('D: no founder role is presented as employment', async ({ page }) => {
    await page.goto('career/');
    await expect(page.locator('main')).not.toContainText('Founder');
    await expect(page.locator('main')).not.toContainText('Agentic Quality Frameworks');
    await expect(page.getByRole('heading', { name: /Author & Architect/ })).toBeVisible();
  });
  test('E: AI-Native Banking labels every kind of statement', async ({ page, isMobile }) => {
    await page.goto('');
    await nav(page, isMobile, null, 'AI-Native Banking');
    await expect(page.locator('h1')).toContainText('AI-Native Banking');
    for (const k of ['Historical professional experience', 'Implemented framework capability', 'Original architectural research', 'Proposed banking adaptation', 'Possible future offering'])
      await expect(page.getByText(k, { exact: true })).toBeVisible();
    await expect(page.getByText(/not.*implemented in a bank/i).first()).toBeVisible();
  });
  test('F: framework page has the executive structure', async ({ page }) => {
    await page.goto('frameworks/assured-autonomy/');
    for (const h of ['The executive problem', 'Business value', 'Who uses it', 'Operating model and architecture', 'Governance', 'Technical capabilities', 'Implementation maturity'])
      await expect(page.getByRole('heading', { name: h, exact: true })).toBeVisible();
    await expect(page.getByText('Not published', { exact: false })).toHaveCount(0);
  });
  test('G: My Journey and Books templates are ready and invent nothing', async ({ page }) => {
    await page.goto('my-journey/');
    await expect(page.locator('.chapters > li')).toHaveCount(11);
    await expect(page.getByRole('heading', { name: /Childhood in Siberia/ })).toBeVisible();
    await expect(page.getByText('Owner text to come').first()).toBeVisible();
    await page.goto('books/');
    await expect(page.getByRole('heading', { name: /working title to be supplied/ })).toBeVisible();
  });
  test('H: keyboard user can skip to content', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard journey runs on desktop');
    await page.goto('');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });
  test('I: navigation groups related sections', async ({ page, isMobile }) => {
    test.skip(isMobile, 'desktop dropdowns');
    await page.goto('');
    await page.locator('.dd summary', { hasText: 'Knowledge' }).click();
    for (const l of ['Insights', 'Resources', 'Academy', 'Books']) await expect(page.locator('.dd[open]').getByRole('link', { name: l })).toBeVisible();
    await expect(page.locator('.links > li')).toHaveCount(5);
  });
});

test('all internal links on every page resolve', async ({ page, request, isMobile }) => {
  test.setTimeout(120_000); // crawls ~28 pages; slower when the suite runs in parallel
  test.skip(isMobile, 'crawl once');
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
    // Markdown links must carry the base path too
    const raw = await page.locator('main a[href^="/"]').evaluateAll((els, b) => els.map((e) => e.getAttribute('href')!).filter((h) => !h.startsWith(b + '/')), base);
    bad.push(...raw.map((h) => `${r}: link without base path ${h}`));
  }
  expect(bad).toEqual([]);
  expect(seen.size).toBeGreaterThanOrEqual(25);
});
