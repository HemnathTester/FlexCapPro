import { test, expect, newSupplier, openSuppliers, supplierNames, submitAdd, openAdd, fillAdd } from './_support/supplier';
// Manual: TC-VAL-009. VERIFIED 2026-10-21: the browser does not check the country; the server rejects it and the pop-up shows its message.
test("AS-VAL-09-UNRECOGNISED-COUNTRY-IS-REFUSED The country XYZLAND is refused with \"Enter a valid country name\" and no supplier is created", async ({ page }) => {
  await openAdd(page);
  const before = await supplierNames(page);
  const s = newSupplier({ country: 'XYZLAND' });
  await fillAdd(page, s);
  await submitAdd(page).click();
  await expect(page.getByText('Enter a valid country name').first()).toBeVisible({ timeout: 15000 });
  await page.getByRole('button', { name: 'OK' }).click().catch(() => undefined);
  await openSuppliers(page);
  expect(await supplierNames(page), 'nothing was created').toEqual(before);
});
