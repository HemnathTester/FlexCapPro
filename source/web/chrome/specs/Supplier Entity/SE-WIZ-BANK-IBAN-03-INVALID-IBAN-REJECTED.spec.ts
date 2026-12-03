import { test, expect, openWizardAt, expectNoWrites, errorText, fillBankForm, addAccountButton, bankRows } from './_support/wizard';

// Manual: TC_BANK_IBAN_03.
test("SE-WIZ-BANK-IBAN-03-INVALID-IBAN-REJECTED An invalid IBAN (AE12) is rejected with a message and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await fillBankForm(w, { bankIdentifierNumber: "AE12" });
  await addAccountButton(page).click();
  await page.waitForTimeout(600);
  {
    expect(await errorText(page, "bankIdentifierNumber"), 'a message for AE12').not.toBe('');
    await expect(bankRows(page), 'nothing is added to the table').toHaveCount(0);
  }
  expectNoWrites(w);
});
