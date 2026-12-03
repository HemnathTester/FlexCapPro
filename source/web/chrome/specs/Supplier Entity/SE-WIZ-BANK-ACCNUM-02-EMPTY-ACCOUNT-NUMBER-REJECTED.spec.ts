import { test, expect, openWizardAt, expectNoWrites, errorText, fillBankForm, addAccountButton, bankRows } from './_support/wizard';

// Manual: TC_BANK_ACCNUM_02. LIVE: The live message is "Account number is required." (lower-case n).
test("SE-WIZ-BANK-ACCNUM-02-EMPTY-ACCOUNT-NUMBER-REJECTED An empty Account Number shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await fillBankForm(w, { accountNumber: null });
  await addAccountButton(page).click();
  await page.waitForTimeout(600);
  expect.soft(await errorText(page, "accountNumber"), 'inline "required" message').toMatch(/required/i);
  await expect.soft(bankRows(page), 'nothing is added to the table').toHaveCount(0);
  expectNoWrites(w);
});
