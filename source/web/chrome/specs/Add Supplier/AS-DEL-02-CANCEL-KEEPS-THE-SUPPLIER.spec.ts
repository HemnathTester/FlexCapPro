import { test, expect, SHARED, rowsOf, rowOf, trashIcon, openSuppliers } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-DEL-02-CANCEL-KEEPS-THE-SUPPLIER Cancel in the Delete Supplier question keeps the supplier and sends no delete", async ({ page }) => {
  const deletes: string[] = [];
  page.on('request', (r) => { if (r.method() === 'DELETE') deletes.push(r.url()); });
  await openSuppliers(page);
  const before = await rowsOf(page).count();
  await trashIcon(rowOf(page, SHARED).first()).click();
  await page.getByRole('button', { name: /^Cancel$/ }).first().click();
  await page.waitForTimeout(1000);
  expect(await rowsOf(page).count()).toBe(before);
  expect(deletes).toEqual([]);
});
