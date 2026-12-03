import { test, expect, newSupplier, submitAdd, openAdd, fillAdd, dialogText, guardCreate } from './_support/supplier';
// Manual: TC-VAL-010. Checked locally: the create request is answered by the test, so no (permanent) supplier is created.
test("AS-VAL-10-VALID-COUNTRY-IS-ACCEPTED A recognised country (United Arab Emirates) passes validation and is sent", async ({ page }) => {
  const seen = await guardCreate(page, 'fake');
  await openAdd(page);
  await fillAdd(page, newSupplier({ country: "United Arab Emirates" }));
  await submitAdd(page).click();
  await expect.poll(() => seen.length, { timeout: 8000 }).toBe(1);
  expect(seen[0].country, 'sent as typed').toBe("United Arab Emirates");
  expect(await dialogText(page), 'no validation message').not.toMatch(/required|Invalid/i);
});
