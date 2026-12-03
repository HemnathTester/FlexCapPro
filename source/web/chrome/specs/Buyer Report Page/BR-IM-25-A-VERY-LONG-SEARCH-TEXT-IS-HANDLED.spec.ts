import { test, expect, showing, searchFor, emptyState, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-25-A-VERY-LONG-SEARCH-TEXT-IS-HANDLED A 500-character search is handled without an error and the list recovers", async ({ page }) => {
  await openInvoiceMaster(page);
  const all = (await showing(page)).total;
  await searchFor(page, 'A'.repeat(500));
  await expect(emptyState(page)).toBeVisible();
  await searchFor(page, '');
  expect((await showing(page)).total).toBe(all);
});
