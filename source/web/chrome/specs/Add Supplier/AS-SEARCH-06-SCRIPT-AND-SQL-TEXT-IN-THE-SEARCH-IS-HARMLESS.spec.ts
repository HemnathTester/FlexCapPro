import { test, expect, rowsOf, searchBox, openSuppliers, supplierNames } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-SEARCH-06-SCRIPT-AND-SQL-TEXT-IN-THE-SEARCH-IS-HARMLESS Script text and SQL text typed in the search find nothing, raise no pop-up and the list comes back", async ({ page }) => {
  const dialogs: string[] = [];
  page.on('dialog', async (d) => { dialogs.push(d.message()); await d.dismiss(); });
  await openSuppliers(page);
  const all = await supplierNames(page);
  for (const text of ['<script>alert(1)</script>', "' OR 1=1 --"]) {
    await searchBox(page).fill(text);
    await page.waitForTimeout(1200);
    expect(await rowsOf(page).count(), 'no row matches ' + text).toBe(0);
  }
  expect(dialogs).toEqual([]);
  await searchBox(page).fill('');
  await page.waitForTimeout(1500);
  expect(await supplierNames(page)).toEqual(all);
});
