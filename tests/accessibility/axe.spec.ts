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
for (const r of ['', 'career/freedom/', 'ai-native-banking/']) {
  test(`dark colour scheme passes on /${r}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto(r);
    const res = await new AxeBuilder({ page }).withTags(['wcag2aa']).analyze();
    expect(res.violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
  });
}
