import { test, expect, showing, searchFor, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-04-BUSINESS-SEARCH-IGNORES-UPPER-AND-LOWER-CASE Searching in lower case and in upper case finds the same invoices", async ({ page }) => {
  await openInvoiceMaster(page);
  await searchFor(page, 'PRODUBAI');
  const upper = (await showing(page)).total;
  await searchFor(page, 'produbai');
  const lower = (await showing(page)).total;
  expect(lower).toBe(upper);
});
