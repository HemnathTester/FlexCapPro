import { test, expect, openWizardAt, expectNoWrites, addBank, fld, bankNameSelect } from './_support/wizard';

// New (live-UI review 2026-10-14). After Add Account the form is emptied ready for the next account (no old values left, bank not selected).
test('SE-WIZ-BANK-RESET-01-FORM-CLEARS-AFTER-ADDING-ACCOUNT After a bank account is added the form fields are empty again', async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await addBank(w);
  for (const f of ['bankIdentifierNumber', 'accountNumber', 'accountName', 'bankBranch', 'bankEmirate', 'bicCode']) await expect(fld(page, f), `${f} is empty`).toHaveValue('');
  await expect(bankNameSelect(page), 'no bank selected').toContainText('Bank Name');
  expectNoWrites(w);
});
