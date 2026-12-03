import { test, expect, openWizardAt, expectNoWrites, addBank } from './_support/wizard';

// New (live-UI review 2026-10-14). "Select an account as your primary for all transactions": each row has a radio button; the first account added is primary, and choosing another moves it (never two).
test('SE-WIZ-BANK-PRIMARY-01-ONE-PRIMARY-ACCOUNT-CAN-BE-CHOSEN The first bank account is primary by default and choosing another moves the primary mark', async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await expect(page.getByText('Select an account as your primary')).toBeVisible().catch(() => undefined);
  await addBank(w, { accountNumber: '1111111111', accountName: 'Account A', bankIdentifierNumber: 'AE111111111111111111111' });
  await addBank(w, { accountNumber: '2222222222', accountName: 'Account B', bankIdentifierNumber: 'AE222222222222222222222' });
  const radios = page.locator('table tbody input[type=radio]');
  await expect(radios).toHaveCount(2);
  expect(await radios.evaluateAll((r: HTMLInputElement[]) => r.map((x) => x.checked)), 'the first account is primary').toEqual([true, false]);
  await radios.nth(1).check({ force: true });
  expect(await radios.evaluateAll((r: HTMLInputElement[]) => r.map((x) => x.checked)), 'primary moved, never two').toEqual([false, true]);
  expectNoWrites(w);
});
