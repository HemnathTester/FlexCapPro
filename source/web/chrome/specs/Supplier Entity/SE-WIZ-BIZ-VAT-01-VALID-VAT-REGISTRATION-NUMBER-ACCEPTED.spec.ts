import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_VAT_01.
test("SE-WIZ-BIZ-VAT-01-VALID-VAT-REGISTRATION-NUMBER-ACCEPTED A valid VAT Registration Number is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "vatRegistrationNumber", "RE9838948932948");
  await touch(page, "vatRegistrationNumber");
  expect(await valueOf(page, "vatRegistrationNumber"), 'the value is kept').toBe("RE9838948932948");
  expect(await errorText(page, "vatRegistrationNumber"), 'no validation message').toBe('');
  expectNoWrites(w);
});
