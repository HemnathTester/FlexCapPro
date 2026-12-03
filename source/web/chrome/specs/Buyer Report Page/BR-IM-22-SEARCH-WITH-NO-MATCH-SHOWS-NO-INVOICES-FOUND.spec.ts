import { test, expect, showing, searchFor, emptyState, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-22-SEARCH-WITH-NO-MATCH-SHOWS-NO-INVOICES-FOUND A Business Name that does not exist shows No Invoices Found and the page stays usable", async ({ page }) => {
  await openInvoiceMaster(page);
  const all = (await showing(page)).total;
  await searchFor(page, 'ZZZNOSUCHBUSINESS');
  await expect(emptyState(page)).toBeVisible();
  await expect(page.getByRole('button', { name: /Add or Remove Column/ })).toBeVisible();
  await searchFor(page, '');
  expect((await showing(page)).total, 'the list comes back when the search is cleared').toBe(all);
});
