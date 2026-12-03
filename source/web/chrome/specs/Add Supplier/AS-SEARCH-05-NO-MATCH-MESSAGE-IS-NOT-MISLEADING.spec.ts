import { test, expect, searchBox, openSuppliers } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21). VERIFIED 2026-10-21: a search with no match shows "You haven’t added or mapped any suppliers yet" and all four tiles drop to 0.
test("AS-SEARCH-05-NO-MATCH-MESSAGE-IS-NOT-MISLEADING A search with no match does not tell the buyer they have not added any suppliers @known-defect", async ({ page }) => {
  await openSuppliers(page);
  await searchBox(page).fill('ZZZNOTAREALSUPPLIER');
  await page.waitForTimeout(1500);
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(text, 'the empty state talks about the search, not about having no suppliers').not.toMatch(/haven.t added or mapped any suppliers/i);
});
