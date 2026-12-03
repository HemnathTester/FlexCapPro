import { test, expect, searchBox, openSuppliers, supplierNames } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-SEARCH-07-ARABIC-SYMBOL-SPACE-AND-LONG-SEARCHES-DO-NOT-BREAK-THE-PAGE Arabic text, symbols, spaces only and 500 characters in the search leave the page working and the list comes back", async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await openSuppliers(page);
  const all = await supplierNames(page);
  const long = 'A'.repeat(500);
  for (const text of ['درهم', '%_&#@!', '     ', long]) {
    await searchBox(page).fill(text);
    await page.waitForTimeout(1200);
    await expect(searchBox(page), 'search box still there').toBeVisible();
  }
  await searchBox(page).fill('');
  await page.waitForTimeout(1500);
  expect(await supplierNames(page)).toEqual(all);
  expect(errors).toEqual([]);
});
