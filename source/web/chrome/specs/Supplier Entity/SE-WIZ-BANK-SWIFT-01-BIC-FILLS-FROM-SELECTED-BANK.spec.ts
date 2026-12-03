import { test, expect, openWizardAt, expectNoWrites, pickBank, fld } from './_support/wizard';

// New (live-UI review 2026-10-14). Choosing a bank fills the Swift/BIC Code (ABU DHABI COMMERCIAL BANK -> ADCBAEAA); a different bank gives a different, well-formed code.
test('SE-WIZ-BANK-SWIFT-01-BIC-FILLS-FROM-SELECTED-BANK Choosing a bank fills the Swift/BIC Code and a different bank changes it', async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  const bic = fld(page, 'bicCode');
  await expect(bic, 'empty before a bank is chosen').toHaveValue('');
  await pickBank(page, 'ABU DHABI COMMERCIAL BANK');
  await expect(bic).toHaveValue('ADCBAEAA');
  await pickBank(page, 'ABU DHABI ISLAMIC BANK');
  const second = await bic.inputValue();
  expect(second, 'a different bank gives a different code').not.toBe('ADCBAEAA');
  expect(second, 'well-formed BIC (8 or 11 characters)').toMatch(/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/);
  expectNoWrites(w);
});
