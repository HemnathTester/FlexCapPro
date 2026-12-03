import { test, expect, newSupplier, supplierNames, addDialog, closeAdd, openAdd, fillAdd, guardCreate } from './_support/supplier';
// Manual: TC-FUNC-020.
test("AS-ADD-03-CLOSING-THE-POPUP-CREATES-NOTHING Closing the pop-up with the X after typing creates no supplier", async ({ page }) => {
  const seen = await guardCreate(page, 'abort');
  await openAdd(page);
  const before = await supplierNames(page);
  await fillAdd(page, newSupplier());
  await closeAdd(page).click();
  await expect(addDialog(page)).toHaveCount(0);
  expect(seen, 'no create request was sent').toEqual([]);
  expect(await supplierNames(page)).toEqual(before);
});
