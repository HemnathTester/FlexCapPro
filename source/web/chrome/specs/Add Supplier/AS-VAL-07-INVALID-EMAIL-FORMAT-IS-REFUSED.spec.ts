import { test, expect, newSupplier, submitAdd, openAdd, fillAdd, dialogText, guardCreate } from './_support/supplier';
// Manual: TC-VAL-007.
test("AS-VAL-07-INVALID-EMAIL-FORMAT-IS-REFUSED The email abc@ is refused with \"Invalid Supplier Email.\" and nothing is sent", async ({ page }) => {
  const seen = await guardCreate(page, 'abort');
  await openAdd(page);
  await fillAdd(page, newSupplier({ email: 'abc@' }));
  await submitAdd(page).click();
  await page.waitForTimeout(1200);
  expect(await dialogText(page)).toContain('Invalid Supplier Email.');
  expect(seen).toEqual([]);
});
