import { test, expect, openWizardAt, expectNoWrites, errorText, fillBankForm, addAccountButton, bankRows } from './_support/wizard';

// Manual: TC_BANK_NAME_02.
test("SE-WIZ-BANK-NAME-02-EMPTY-BANK-NAME-REJECTED An empty Bank Name shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await fillBankForm(w, { bankName: null });
  await addAccountButton(page).click();
  await page.waitForTimeout(600);
  expect.soft(await errorText(page, "bankName"), 'inline "required" message').toMatch(/required/i);
  await expect.soft(bankRows(page), 'nothing is added to the table').toHaveCount(0);
  expectNoWrites(w);
});
