import { test, expect, showing, searchFor, emptyState, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-26-ARABIC-AND-SPECIAL-CHARACTERS-IN-THE-SEARCH-ARE-HANDLED Arabic text and symbols in the search find nothing and do not break the page", async ({ page }) => {
  await openInvoiceMaster(page);
  const all = (await showing(page)).total;
  for (const text of ['درهم', '%_&#@!']) {
    await searchFor(page, text);
    await expect(emptyState(page), 'no match for ' + text).toBeVisible();
  }
  await searchFor(page, '');
  expect((await showing(page)).total).toBe(all);
});
