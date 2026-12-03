import { test, expect, openWizardAt, expectNoWrites, addBank, bankRows, fld } from './_support/wizard';

// New (live-UI review 2026-10-14). The pencil on a bank row puts that account back in the form (the button becomes "Update Account"); updating changes the row and adds no second one.
test('SE-WIZ-BANK-EDIT-01-EDIT-ACCOUNT-UPDATES-ROW Editing a listed bank account loads it into the form and Update Account changes the row without adding another', async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await addBank(w, { accountNumber: '1111111111', accountName: 'Account A', bankIdentifierNumber: 'AE111111111111111111111' });
  await expect(bankRows(page)).toHaveCount(1);
  await bankRows(page).first().locator('button[title=Edit]').click();
  await expect(fld(page, 'bankIdentifierNumber')).toHaveValue('AE111111111111111111111');
  await expect(fld(page, 'accountName')).toHaveValue('Account A');
  await fld(page, 'bankBranch').fill('Changed Branch');
  await page.getByRole('button', { name: 'Update Account' }).click();
  await expect(bankRows(page), 'still one account').toHaveCount(1);
  await expect(bankRows(page).first()).toContainText('Changed Branch');
  await expect(page.getByRole('button', { name: 'Add Account' }), 'the form is back to adding').toBeVisible();
  expectNoWrites(w);
});
