import { test, expect } from '@playwright/test';
// Runs only against the private preview build (TEST_PREVIEW=1): drafts appear, labelled, and never indexed.
test.skip(process.env.TEST_PREVIEW !== '1', 'preview build only');
test('preview shows draft sections with labels and noindex', async ({ page }) => {
  await page.goto('academy/');
  await expect(page.locator('.draft-flag').first()).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await page.goto('insights/assured-autonomy-launch/');
  await expect(page.locator('h1')).toContainText('autonomy');
});
