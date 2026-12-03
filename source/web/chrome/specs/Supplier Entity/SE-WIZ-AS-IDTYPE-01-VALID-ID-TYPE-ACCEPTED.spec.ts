import { test, expect, openWizardAt, expectNoWrites, fld, errorText } from './_support/wizard';

// Manual: TC_AS_IDTYPE_01.
test("SE-WIZ-AS-IDTYPE-01-VALID-ID-TYPE-ACCEPTED A valid ID Type is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fld(page, "idType").selectOption({ label: "Emirates ID" });
  const shown = await fld(page, "idType").evaluate((e) => (e as HTMLSelectElement).selectedOptions[0]?.textContent?.trim());
  expect(shown, 'the choice is kept').toBe("Emirates ID");
  expect(await errorText(page, "idType"), 'no validation message').toBe('');
  expectNoWrites(w);
});
