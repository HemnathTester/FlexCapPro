import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_ZIP_01. LIVE: The field holds at most 10 characters.
test("BE-WIZ-BIZ-ZIP-01-VALID-ZIP-CODE-ACCEPTED A valid ZIP Code is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "zipCode", "687376");
  await touch(page, "zipCode");
  expect(await valueOf(page, "zipCode"), 'the value is kept').toBe("687376");
  expect(await errorText(page, "zipCode"), 'no validation message').toBe('');
  expectNoWrites(w);
});
