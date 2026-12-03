import { test, expect, newSupplier, submitAdd, openAdd, fillAdd, dialogText, guardCreate } from './_support/supplier';
// Manual: TC-VAL-001.
test("AS-VAL-01-EMPTY-BUSINESS-NAME-IS-REFUSED Leaving Supplier Business Name empty is refused with \"Supplier Business Name is required.\" and nothing is sent", async ({ page }) => {
  const seen = await guardCreate(page, 'abort');
  await openAdd(page);
  await fillAdd(page, newSupplier({ businessLegalName: '' }));
  await submitAdd(page).click();
  await page.waitForTimeout(1200);
  expect(await dialogText(page)).toContain("Supplier Business Name is required.");
  expect(seen, 'the form was not submitted').toEqual([]);
});
