import { test, expect, PAYMENT_STATUS, showing, searchFor, pickStatus, columnValues, emptyState, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-27-STATUS-FILTER-STAYS-WHEN-THE-SEARCH-IS-CLEARED A status filter and a search work together and the filter stays after the search is cleared", async ({ page }) => {
  await openInvoiceMaster(page);
  await pickStatus(page, 'PAID OFFLINE');
  const filtered = (await showing(page)).total;
  await searchFor(page, 'ZZZNOSUCHBUSINESS');
  await expect(emptyState(page)).toBeVisible();
  await searchFor(page, '');
  expect((await showing(page)).total, 'the status filter is still applied').toBe(filtered);
  for (const v of await columnValues(page, PAYMENT_STATUS)) expect(v).toBe('PAID OFFLINE');
});
