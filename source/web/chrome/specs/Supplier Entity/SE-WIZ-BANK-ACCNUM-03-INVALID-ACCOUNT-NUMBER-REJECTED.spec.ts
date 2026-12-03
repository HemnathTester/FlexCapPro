import { test, expect, openWizardAt, expectNoWrites, errorText, fillBankForm, addAccountButton, bankRows } from './_support/wizard';

// Manual: TC_BANK_ACCNUM_03. LIVE: The manual case has no test data ("None"); letters and symbols are used here.
test("SE-WIZ-BANK-ACCNUM-03-INVALID-ACCOUNT-NUMBER-REJECTED An invalid Account Number (12ab@#) is rejected with a message and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await fillBankForm(w, { accountNumber: "12ab@#" });
  await addAccountButton(page).click();
  await page.waitForTimeout(600);
  {
    expect(await errorText(page, "accountNumber"), 'a message for 12ab@#').not.toBe('');
    await expect(bankRows(page), 'nothing is added to the table').toHaveCount(0);
  }
  expectNoWrites(w);
});
