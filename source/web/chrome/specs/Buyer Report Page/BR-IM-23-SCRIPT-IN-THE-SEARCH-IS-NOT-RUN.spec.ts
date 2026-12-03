import { test, expect, showingLabel, searchFor, emptyState, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-23-SCRIPT-IN-THE-SEARCH-IS-NOT-RUN Script text typed in the search box is treated as text: no pop-up and no results", async ({ page, browser }) => {
  const dialogs: string[] = [];
  page.on('dialog', async (d) => { dialogs.push(d.message()); await d.dismiss(); });
  await openInvoiceMaster(page);
  await searchFor(page, '<script>alert(1)</script>');
  await expect(emptyState(page)).toBeVisible();
  expect(dialogs, 'no browser pop-up was raised').toEqual([]);
  await searchFor(page, '');
  await expect(showingLabel(page)).toBeVisible();
});
