import { test, expect, openWizardAt, expectNoWrites, allErrors, file, fillBankForm, addAccountButton, bankRows } from './_support/wizard';

// Manual: TC_BANK_LETTER_U02.
test("SE-WIZ-BANK-LETTER-U02-BANK-LETTER-REQUIRED Bank Letter is mandatory: without a file the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await fillBankForm(w, {}, { letter: false });
  await addAccountButton(page).click();
  await page.waitForTimeout(600);
  const errors = await allErrors(page);
  expect(errors.some((e) => /letter/i .test(e) && /required/i.test(e)), `a "required" message for the file (messages: ${errors.join(' | ')})`).toBe(true);
  await expect(bankRows(page), 'nothing is added to the table').toHaveCount(0);
  expectNoWrites(w);
});
