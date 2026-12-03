import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BANK_ACCNAME_01.
test("SE-WIZ-BANK-ACCNAME-01-VALID-ACCOUNT-NAME-ACCEPTED A valid Account Name is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await setValue(page, "accountName", "Rehan Airlines LLC");
  await touch(page, "accountName");
  expect(await valueOf(page, "accountName"), 'the value is kept').toBe("Rehan Airlines LLC");
  expect(await errorText(page, "accountName"), 'no validation message').toBe('');
  expectNoWrites(w);
});
