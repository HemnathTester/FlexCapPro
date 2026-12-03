import { test, expect, openDashboard, section, chartDrawn } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21).
test("BD-HOME-01-DASHBOARD-SHOWS-ALL-NINE-BLOCKS The Dashboard shows Today’s Activity, the Stats table and the seven chart blocks, all drawn, without a page error", async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await openDashboard(page);
  for (const id of ['todaysActivity', 'statistics', 'invoiceDistribution', 'invoiceCountDistribution', 'rejectOrWithdrawnStake', 'invoiceAgingByDays', 'invoiceSettled', 'invoicePending', 'creditReview', 'paymentDue']) await expect(section(page, id), id).toBeVisible();
  for (const id of ['invoiceDistribution', 'invoiceCountDistribution', 'rejectOrWithdrawnStake', 'invoiceAgingByDays', 'invoiceSettled', 'invoicePending', 'creditReview', 'paymentDue']) expect(await chartDrawn(page, id), id + ' chart').toBe(true);
  expect(errors).toEqual([]);
});
