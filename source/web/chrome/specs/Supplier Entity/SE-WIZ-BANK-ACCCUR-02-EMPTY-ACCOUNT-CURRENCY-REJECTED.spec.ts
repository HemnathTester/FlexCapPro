import { test, expect, openWizardAt, expectNoWrites, errorText, fillBankForm, addAccountButton, bankRows } from './_support/wizard';

// Manual: TC_BANK_ACCCUR_02.
test("SE-WIZ-BANK-ACCCUR-02-EMPTY-ACCOUNT-CURRENCY-REJECTED An empty Account Currency shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await fillBankForm(w, { accountCurrency: null });
  await addAccountButton(page).click();
  await page.waitForTimeout(600);
  expect.soft(await errorText(page, "accountCurrency"), 'inline "required" message').toMatch(/required/i);
  await expect.soft(bankRows(page), 'nothing is added to the table').toHaveCount(0);
  expectNoWrites(w);
});
