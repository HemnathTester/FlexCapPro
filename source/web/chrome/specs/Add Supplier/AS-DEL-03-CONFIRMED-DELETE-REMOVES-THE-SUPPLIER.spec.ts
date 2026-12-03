import { test, expect, SHARED, rowsOf, rowOf, trashIcon, openSuppliers } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21). VERIFIED 2026-10-21: the delete answers HTTP 200 with {"code":500,"message":"Cannot delete supplier mapping. Mapping not found."} and the supplier stays. If this ever succeeds the shared QA supplier is gone and the edit scripts need a new one (AS-ADD-02 creates one).
test("AS-DEL-03-CONFIRMED-DELETE-REMOVES-THE-SUPPLIER Confirming Delete on a supplier with no invoices removes it from the list @known-defect", async ({ page }) => {
  await openSuppliers(page);
  const before = await rowsOf(page).count();
  await trashIcon(rowOf(page, SHARED).first()).click();
  const [res] = await Promise.all([page.waitForResponse((r) => /delete-client/.test(r.url()), { timeout: 15000 }), page.getByRole('button', { name: /Yes, Delete/ }).click()]);
  const body = await res.json().catch(() => ({}));
  await page.waitForTimeout(1500);
  expect(body.status, 'delete answered: ' + (body.message ?? '')).toBe('SUCCESS');
  await openSuppliers(page);
  expect(await rowsOf(page).count()).toBe(before - 1);
});
