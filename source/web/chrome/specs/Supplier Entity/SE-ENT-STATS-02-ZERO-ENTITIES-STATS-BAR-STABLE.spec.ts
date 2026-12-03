import { test, expect, mockBusinesses, readStats } from './_support/entity';

// Manual: TC_ENT_STATS_02. Answered locally with an empty entity list (see SE-ENT-EMPTY-01-NO-ENTITIES-EMPTY-STATE).
// LIVE (2026-10-14): with no entities the three summary tiles are not shown at all, which the manual case accepts ("shows 0 for all tiles, or is hidden").
test('SE-ENT-STATS-02-ZERO-ENTITIES-STATS-BAR-STABLE With zero entities the stats bar shows zeros (or is hidden) without errors, consistent with the empty state', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  await mockBusinesses(page, []);
  await page.goto('/entity');
  await expect(page.getByText('No Entities found')).toBeVisible({ timeout: 20000 });
  const body = await page.locator('body').innerText();
  expect(body, 'no broken values in the page').not.toMatch(/NaN|undefined|null|Infinity/);
  if (/Total Businesses/.test(body)) {
    const stats = await readStats(page);
    expect(stats, 'tiles that are shown must all be zero').toEqual({ total: 0, approved: 0, pendingPsp: 0 });
  }
  expect(pageErrors, 'no uncaught page error').toEqual([]);
});
