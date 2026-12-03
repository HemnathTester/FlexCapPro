import { test, expect, openWizardAt, expectNoWrites, fld, errorText } from './_support/wizard';

// Manual: TC_BIZ_ESTAB_01. LIVE: The list has 11 types (Sole Proprietorship ... PrJSC); "Private Limited Company" from the manual is not one of them, so "LLC" is used.
test("SE-WIZ-BIZ-ESTAB-01-VALID-ESTABLISHMENT-TYPE-ACCEPTED A valid Establishment Type is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fld(page, "establishmentType").selectOption({ label: "LLC" });
  const shown = await fld(page, "establishmentType").evaluate((e) => (e as HTMLSelectElement).selectedOptions[0]?.textContent?.trim());
  expect(shown, 'the choice is kept').toBe("LLC");
  expect(await errorText(page, "establishmentType"), 'no validation message').toBe('');
  expectNoWrites(w);
});
