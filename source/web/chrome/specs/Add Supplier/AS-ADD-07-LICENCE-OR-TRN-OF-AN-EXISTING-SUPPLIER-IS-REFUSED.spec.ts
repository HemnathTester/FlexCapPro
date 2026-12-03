import { test, expect, newSupplier, openSuppliers, supplierNames, submitAdd, openAdd, fillAdd } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21). The licence 1234567890 and TRN 100123456700003 belong to the shared QA supplier created on 2026-10-21.
test("AS-ADD-07-LICENCE-OR-TRN-OF-AN-EXISTING-SUPPLIER-IS-REFUSED Adding a supplier whose Licence and TRN already exist is refused as an existing mapping and creates nothing", async ({ page }) => {
  await openAdd(page);
  const before = await supplierNames(page);
  const s = newSupplier({ commercialLicenseNumber: '1234567890', trnNumber: '100123456700003' });
  await fillAdd(page, s);
  await submitAdd(page).click();
  await expect(page.getByText(/already mapped|Duplicate/i).first()).toBeVisible({ timeout: 15000 });
  await page.getByRole('button', { name: 'OK' }).click().catch(() => undefined);
  await openSuppliers(page);
  expect(await supplierNames(page)).toEqual(before);
});
