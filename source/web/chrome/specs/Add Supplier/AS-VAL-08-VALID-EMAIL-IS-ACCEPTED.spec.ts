import { test, expect, newSupplier, submitAdd, openAdd, fillAdd, dialogText, guardCreate } from './_support/supplier';
// Manual: TC-VAL-008. Checked locally: the create request is answered by the test, so no (permanent) supplier is created.
test("AS-VAL-08-VALID-EMAIL-IS-ACCEPTED A valid email (contact@produbai.com) passes validation and is sent", async ({ page }) => {
  const seen = await guardCreate(page, 'fake');
  await openAdd(page);
  await fillAdd(page, newSupplier({ email: "contact@produbai.com" }));
  await submitAdd(page).click();
  await expect.poll(() => seen.length, { timeout: 8000 }).toBe(1);
  expect(seen[0].email, 'sent as typed').toBe("contact@produbai.com");
  expect(await dialogText(page), 'no validation message').not.toMatch(/required|Invalid/i);
});
