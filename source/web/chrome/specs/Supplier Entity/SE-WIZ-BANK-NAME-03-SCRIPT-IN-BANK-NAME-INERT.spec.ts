import { test, expect, openWizardAt, expectNoWrites, fillBankForm, addAccountButton, bankRows, bankNameSelect } from './_support/wizard';

// Manual: TC_BANK_NAME_03.
test("SE-WIZ-BANK-NAME-03-SCRIPT-IN-BANK-NAME-INERT A script in Bank Name runs nothing and is never rendered as markup (it is stripped or rejected)", async ({ page }) => {
  const dialogs: string[] = [];
  const pageErrors: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  page.on('pageerror', (e) => pageErrors.push(e.message));
  const w = await openWizardAt(page, 'bank');
  await bankNameSelect(page).click();
  await bankNameSelect(page).locator('input[role=combobox]').fill("<script>alert(1)</script>");
  await page.waitForTimeout(500);
  expect(await page.locator('.ng-dropdown-panel .ng-option:not(.ng-option-disabled)').count(), 'the text selects no bank').toBe(0);
  expect(await page.locator('script', { hasText: 'alert(1)' }).count(), 'no injected script element').toBe(0);
  expect(dialogs, 'no script may run').toEqual([]);
  expect(pageErrors, 'no page error').toEqual([]);
  await page.keyboard.press('Escape');
  await fillBankForm(w, {}, { bank: false });
  await addAccountButton(page).click();
  await expect(bankRows(page), 'an account without a bank cannot be added').toHaveCount(0);
  expectNoWrites(w);
});
