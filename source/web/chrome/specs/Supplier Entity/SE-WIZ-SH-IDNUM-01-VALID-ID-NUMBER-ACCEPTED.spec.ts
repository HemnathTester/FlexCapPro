import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_SH_IDNUM_01.
test("SE-WIZ-SH-IDNUM-01-VALID-ID-NUMBER-ACCEPTED A valid ID Number is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await setValue(page, "idNumber", "A1234567");
  await touch(page, "idNumber");
  expect(await valueOf(page, "idNumber"), 'the value is kept').toBe("A1234567");
  expect(await errorText(page, "idNumber"), 'no validation message').toBe('');
  expectNoWrites(w);
});
