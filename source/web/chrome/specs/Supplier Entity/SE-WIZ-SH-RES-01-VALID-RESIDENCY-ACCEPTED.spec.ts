import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_SH_RES_01. LIVE: Residency is a free-text field (letters only), not a dropdown.
test("SE-WIZ-SH-RES-01-VALID-RESIDENCY-ACCEPTED A valid Residency is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await setValue(page, "residency", "United Arab Emirates");
  await touch(page, "residency");
  expect(await valueOf(page, "residency"), 'the value is kept').toBe("United Arab Emirates");
  expect(await errorText(page, "residency"), 'no validation message').toBe('');
  expectNoWrites(w);
});
