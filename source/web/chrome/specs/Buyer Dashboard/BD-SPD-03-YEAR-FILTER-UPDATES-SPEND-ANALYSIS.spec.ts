import { test, expect, openDashboard, section, chartDrawn, pick, optionsOf } from './_support/dash';
// Manual: TC_BSPEND_YEAR_01. The data holds one year (2026), so "Last 1 Year" and "All Years" of the manual case are the same view here.
test("BD-SPD-03-YEAR-FILTER-UPDATES-SPEND-ANALYSIS Choosing a year on Spend Analysis updates the filter and the chart stays drawn", async ({ page }) => {
  await openDashboard(page);
  const years = await optionsOf(page, 'creditReview', 'ALL YEARS');
  expect(years).toEqual(expect.arrayContaining(['ALL YEARS', '2026']));
  await pick(page, 'creditReview', 'ALL YEARS', '2026');
  await expect(section(page, 'creditReview').locator('.pill-label', { hasText: '2026' })).toBeVisible();
  expect(await chartDrawn(page, 'creditReview')).toBe(true);
});
