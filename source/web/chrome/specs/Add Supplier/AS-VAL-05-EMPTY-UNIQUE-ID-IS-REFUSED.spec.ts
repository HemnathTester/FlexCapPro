import { test, expect, newSupplier, submitAdd, openAdd, fillAdd, dialogText, guardCreate } from './_support/supplier';
// Manual: TC-VAL-005.
test("AS-VAL-05-EMPTY-UNIQUE-ID-IS-REFUSED Leaving Supplier Unique ID empty is refused with \"Supplier Unique ID is required.\" and nothing is sent", async ({ page }) => {
  const seen = await guardCreate(page, 'abort');
  await openAdd(page);
  await fillAdd(page, newSupplier({ clientUid: '' }));
  await submitAdd(page).click();
  await page.waitForTimeout(1200);
  expect(await dialogText(page)).toContain("Supplier Unique ID is required.");
  expect(seen, 'the form was not submitted').toEqual([]);
});
