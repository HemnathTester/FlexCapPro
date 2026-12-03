import { test, expect, showing, searchFor, emptyState, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-24-SQL-TEXT-IN-THE-SEARCH-FINDS-NOTHING-AND-DOES-NOT-BREAK-THE-PAGE SQL text typed in the search box finds nothing and the list recovers afterwards", async ({ page }) => {
  await openInvoiceMaster(page);
  const all = (await showing(page)).total;
  await searchFor(page, "' OR 1=1 --");
  await expect(emptyState(page)).toBeVisible();
  await searchFor(page, '');
  expect((await showing(page)).total).toBe(all);
});
