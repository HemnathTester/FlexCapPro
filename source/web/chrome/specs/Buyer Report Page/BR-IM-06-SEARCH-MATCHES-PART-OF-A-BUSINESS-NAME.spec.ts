import { test, expect, searchFor, columnValues, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-06-SEARCH-MATCHES-PART-OF-A-BUSINESS-NAME A search for the middle of a Business Name still finds it", async ({ page }) => {
  await openInvoiceMaster(page);
  await searchFor(page, 'UBAI AIR');
  const names = await columnValues(page, 'Business Name');
  expect(names.length, 'a part of the name finds the business').toBeGreaterThan(0);
  for (const n of names) expect(n.toLowerCase()).toContain('ubai air');
});
