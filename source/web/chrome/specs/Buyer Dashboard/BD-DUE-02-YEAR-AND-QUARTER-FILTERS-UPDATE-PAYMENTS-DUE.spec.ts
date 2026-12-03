import { test, expect, openDashboard, section, chartDrawn, pick } from './_support/dash';
// Manual: TC_BPAYDUE_YEAR_01. LIVE: Payments Due filters by year and quarter, not by "Last 7 Days" as the manual case says (OQ-BD-1).
test("BD-DUE-02-YEAR-AND-QUARTER-FILTERS-UPDATE-PAYMENTS-DUE Choosing a year and a quarter on Payments Due updates the filters and the chart stays drawn", async ({ page }) => {
  await openDashboard(page);
  await pick(page, 'paymentDue', 'ALL YEARS', '2026');
  await pick(page, 'paymentDue', 'ALL QUARTERS', 'Q3');
  await expect(section(page, 'paymentDue').locator('.pill-label', { hasText: '2026' })).toBeVisible();
  await expect(section(page, 'paymentDue').locator('.pill-label', { hasText: 'Q3' })).toBeVisible();
  expect(await chartDrawn(page, 'paymentDue')).toBe(true);
});
