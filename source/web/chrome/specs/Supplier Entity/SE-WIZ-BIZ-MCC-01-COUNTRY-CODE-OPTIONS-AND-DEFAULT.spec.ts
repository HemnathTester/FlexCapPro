import { test, expect, openWizardAt, expectNoWrites } from './_support/wizard';

// New (live-UI review 2026-10-14). The Mobile Number on Business Info has a country-code list in front of it: +971 (UAE) is preselected and the list has 13 codes.
test('SE-WIZ-BIZ-MCC-01-COUNTRY-CODE-OPTIONS-AND-DEFAULT The mobile country code on Business Info defaults to +971 and offers the supported codes', async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  const code = page.locator('select[formcontrolname="mcc"]').first();
  const options = (await code.locator('option').allInnerTexts()).map((s) => s.trim());
  expect(options, 'supported codes').toEqual(['+973', '+968', '+974', '+377', '+971', '+966', '+965', '+1', '+33', '+32', '+41', '+31', '+353']);
  expect((await code.evaluate((s: HTMLSelectElement) => s.options[s.selectedIndex].text)).trim(), 'UAE is preselected').toBe('+971');
  await code.selectOption({ label: '+966' });
  expect((await code.evaluate((s: HTMLSelectElement) => s.options[s.selectedIndex].text)).trim(), 'the choice is kept').toBe('+966');
  expectNoWrites(w);
});
