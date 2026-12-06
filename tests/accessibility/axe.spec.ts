import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { previewRoutes } from '../routes';
for (const r of previewRoutes) {
  test(`no WCAG 2.2 AA violations on /${r}`, async ({ page }) => {
    await page.goto(r);
    const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(res.violations.map((v) => `${v.id}: ${v.nodes.length} node(s) ${v.nodes[0]?.target}`)).toEqual([]);
  });
}
// Brief v3 §8: no automatic dark mode. A visitor with a dark system preference sees the same light design.
test('dark system preference does not switch the design', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('');
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(248, 250, 252)'); // brand guide off-white #F8FAFC
  const res = await new AxeBuilder({ page }).withTags(['wcag2aa']).analyze();
  expect(res.violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
});
