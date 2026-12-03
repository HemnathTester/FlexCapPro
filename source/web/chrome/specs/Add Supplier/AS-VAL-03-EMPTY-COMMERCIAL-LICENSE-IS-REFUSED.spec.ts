import { test, expect, newSupplier, submitAdd, openAdd, fillAdd, dialogText, guardCreate } from './_support/supplier';
// Manual: TC-VAL-003.
test("AS-VAL-03-EMPTY-COMMERCIAL-LICENSE-IS-REFUSED Leaving Supplier Commercial License No. empty is refused with \"Supplier Commercial License Number is required.\" and nothing is sent", async ({ page }) => {
  const seen = await guardCreate(page, 'abort');
  await openAdd(page);
  await fillAdd(page, newSupplier({ commercialLicenseNumber: '' }));
  await submitAdd(page).click();
  await page.waitForTimeout(1200);
  expect(await dialogText(page)).toContain("Supplier Commercial License Number is required.");
  expect(seen, 'the form was not submitted').toEqual([]);
});
