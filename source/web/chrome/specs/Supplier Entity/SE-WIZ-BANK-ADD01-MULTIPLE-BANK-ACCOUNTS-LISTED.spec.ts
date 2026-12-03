import { test, expect, openWizardAt, expectNoWrites, addBank, bankRows } from './_support/wizard';

// Manual: TC_BANK_ADD01.
test("SE-WIZ-BANK-ADD01-MULTIPLE-BANK-ACCOUNTS-LISTED Two bank accounts are added and both are listed with all their details", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await addBank(w, { accountNumber: '1111111111', accountName: 'Account A', bankIdentifierNumber: 'AE111111111111111111111' });
  await addBank(w, { accountNumber: '2222222222', accountName: 'Account B', bankIdentifierNumber: 'AE222222222222222222222' });
  await expect(bankRows(page)).toHaveCount(2);
  const table = (await page.locator('table tbody').innerText()).replace(/\s+/g, ' ');
  for (const t of ['1111111111', '2222222222', 'Account A', 'Account B', 'AED', 'Sheikh Zayed Road Branch', 'Dubai']) expect(table, `table shows "${t}"`).toContain(t);
  expectNoWrites(w);
});
