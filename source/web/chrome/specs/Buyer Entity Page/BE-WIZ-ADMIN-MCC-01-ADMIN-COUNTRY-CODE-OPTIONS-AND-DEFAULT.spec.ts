import { test, expect, openWizardAt, expectNoWrites, fld } from './_support/wizard';

// New (live-UI review 2026-10-14). The Admin Mobile Number has the same country-code list as Business Info: +971 preselected, 13 codes.
test('BE-WIZ-ADMIN-MCC-01-ADMIN-COUNTRY-CODE-OPTIONS-AND-DEFAULT The admin mobile country code defaults to +971 and offers the supported codes', async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  const code = fld(page, 'adminMcc');
  const options = (await code.locator('option').allInnerTexts()).map((s) => s.trim());
  expect(options).toEqual(['+973', '+968', '+974', '+377', '+971', '+966', '+965', '+1', '+33', '+32', '+41', '+31', '+353']);
  expect((await code.evaluate((s: HTMLSelectElement) => s.options[s.selectedIndex].text)).trim(), 'UAE is preselected').toBe('+971');
  await code.selectOption({ label: '+966' });
  expect((await code.evaluate((s: HTMLSelectElement) => s.options[s.selectedIndex].text)).trim(), 'the choice is kept').toBe('+966');
  expectNoWrites(w);
});
