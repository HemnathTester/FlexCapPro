import { test, expect, newSupplier, submitAdd, openAdd, fillAdd, dialogText, guardCreate } from './_support/supplier';
// Manual: TC-VAL-006.
test("AS-VAL-06-EMPTY-EMAIL-IS-REFUSED Leaving Supplier Email empty is refused with \"Supplier Email is required.\" and nothing is sent", async ({ page }) => {
  const seen = await guardCreate(page, 'abort');
  await openAdd(page);
  await fillAdd(page, newSupplier({ email: '' }));
  await submitAdd(page).click();
  await page.waitForTimeout(1200);
  expect(await dialogText(page)).toContain("Supplier Email is required.");
  expect(seen, 'the form was not submitted').toEqual([]);
});
