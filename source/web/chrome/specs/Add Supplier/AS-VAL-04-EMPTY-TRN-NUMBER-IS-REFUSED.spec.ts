import { test, expect, newSupplier, submitAdd, openAdd, fillAdd, dialogText, guardCreate } from './_support/supplier';
// Manual: TC-VAL-004.
test("AS-VAL-04-EMPTY-TRN-NUMBER-IS-REFUSED Leaving Supplier TRN Number empty is refused with \"Supplier TRN Number is required.\" and nothing is sent", async ({ page }) => {
  const seen = await guardCreate(page, 'abort');
  await openAdd(page);
  await fillAdd(page, newSupplier({ trnNumber: '' }));
  await submitAdd(page).click();
  await page.waitForTimeout(1200);
  expect(await dialogText(page)).toContain("Supplier TRN Number is required.");
  expect(seen, 'the form was not submitted').toEqual([]);
});
