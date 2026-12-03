import { test, expect, showing, searchFor, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-05-CLEARING-THE-SEARCH-RESTORES-THE-FULL-LIST Emptying the search box brings back every invoice", async ({ page }) => {
  await openInvoiceMaster(page);
  const all = (await showing(page)).total;
  await searchFor(page, 'PRODUBAI');
  await searchFor(page, '');
  expect((await showing(page)).total).toBe(all);
});
