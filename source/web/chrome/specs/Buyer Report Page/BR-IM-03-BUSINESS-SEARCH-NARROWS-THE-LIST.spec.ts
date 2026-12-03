import { test, expect, showing, searchFor, columnValues, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-03-BUSINESS-SEARCH-NARROWS-THE-LIST Typing a Business Name filters the invoice list to matching businesses only", async ({ page }) => {
  await openInvoiceMaster(page);
  const before = (await showing(page)).total;
  await searchFor(page, 'PRODUBAI');
  const after = await showing(page);
  expect(after.total, 'a search can only narrow the list').toBeLessThanOrEqual(before);
  const names = await columnValues(page, 'Business Name');
  expect(names.length).toBeGreaterThan(0);
  for (const n of names) expect(n.toLowerCase(), 'every row matches the search').toContain('produbai');
});
