import { test, expect, openWizardAt, expectNoWrites, addBank, bankRows } from './_support/wizard';

// New (live-UI review 2026-10-14). The trash icon on a bank row removes that account. KNOWN DEFECT (UAT): clicking it does nothing at all (no confirmation, no request, the row stays) (see KI-SE-012).
test('SE-WIZ-BANK-DEL-01-DELETE-ACCOUNT-REMOVES-ROW Deleting a listed bank account removes its row and keeps the others @known-defect', async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await addBank(w, { accountNumber: '1111111111', accountName: 'Account A', bankIdentifierNumber: 'AE111111111111111111111' });
  await addBank(w, { accountNumber: '2222222222', accountName: 'Account B', bankIdentifierNumber: 'AE222222222222222222222' });
  await expect(bankRows(page)).toHaveCount(2);
  await bankRows(page).nth(1).locator('button[title=Delete]').click();
  const confirm = page.locator('.swal2-confirm:visible');
  if (await confirm.count()) await confirm.click();
  await expect(bankRows(page), 'the second account is gone').toHaveCount(1, { timeout: 5000 });
  await expect(bankRows(page).first()).toContainText('Account A');
  expectNoWrites(w);
});
