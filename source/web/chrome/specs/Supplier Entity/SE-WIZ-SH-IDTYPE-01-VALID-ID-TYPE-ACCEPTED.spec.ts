import { test, expect, openWizardAt, expectNoWrites, fld, errorText } from './_support/wizard';

// Manual: TC_SH_IDTYPE_01.
test("SE-WIZ-SH-IDTYPE-01-VALID-ID-TYPE-ACCEPTED A valid ID Type is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await fld(page, "idType").selectOption({ label: "Passport" });
  const shown = await fld(page, "idType").evaluate((e) => (e as HTMLSelectElement).selectedOptions[0]?.textContent?.trim());
  expect(shown, 'the choice is kept').toBe("Passport");
  expect(await errorText(page, "idType"), 'no validation message').toBe('');
  expectNoWrites(w);
});
