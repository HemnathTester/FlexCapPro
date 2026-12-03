import { test, expect, newSupplier, submitAdd, openAdd, fillAdd, dialogText, guardCreate } from './_support/supplier';
// Manual: TC-VAL-002. Checked locally: the create request is answered by the test, so no (permanent) supplier is created.
test("AS-VAL-02-VALID-BUSINESS-NAME-IS-ACCEPTED A valid Business Name (PRODUBAI AIRLINES) passes validation and is sent", async ({ page }) => {
  const seen = await guardCreate(page, 'fake');
  await openAdd(page);
  await fillAdd(page, newSupplier({ businessLegalName: "PRODUBAI AIRLINES" }));
  await submitAdd(page).click();
  await expect.poll(() => seen.length, { timeout: 8000 }).toBe(1);
  expect(seen[0].businessLegalName, 'sent as typed').toBe("PRODUBAI AIRLINES");
  expect(await dialogText(page), 'no validation message').not.toMatch(/required|Invalid/i);
});
