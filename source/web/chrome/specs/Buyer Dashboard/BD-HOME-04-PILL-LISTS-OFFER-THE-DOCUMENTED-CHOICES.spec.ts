import { test, expect, openDashboard, optionsOf } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21).
test("BD-HOME-04-PILL-LISTS-OFFER-THE-DOCUMENTED-CHOICES The filter lists hold the documented choices (status, reason, relationship manager, year, quarter)", async ({ page }) => {
  await openDashboard(page);
  expect(await optionsOf(page, 'invoiceAgingByDays', 'PENDING')).toEqual(['PENDING', 'PARTIALLY PAID']);
  expect(await optionsOf(page, 'rejectOrWithdrawnStake', 'Overall')).toEqual(['Overall', 'Withdrawn', 'Rejected', 'Disputed']);
  expect(await optionsOf(page, 'invoicePending', "All RM's")).toEqual(expect.arrayContaining(['All Relationship Managers', 'pavan kumar']));
  expect(await optionsOf(page, 'invoicePending', 'All Years')).toEqual(['All Years', '2026']);
  expect(await optionsOf(page, 'invoicePending', 'All Quarters')).toEqual(['All Quarters', 'Q2', 'Q3', 'Q4']);
});
