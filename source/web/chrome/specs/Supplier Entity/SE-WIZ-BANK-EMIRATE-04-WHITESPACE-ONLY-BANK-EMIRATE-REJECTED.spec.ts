import { test, expect, openWizardAt, expectNoWrites, errorText, fillBankForm, addAccountButton, bankRows } from './_support/wizard';

// New (UI gap review 2026-10-14). Spaces are not a value: the box drops them, so the field is empty and mandatory.
test("SE-WIZ-BANK-EMIRATE-04-WHITESPACE-ONLY-BANK-EMIRATE-REJECTED Bank Emirate made of spaces only is treated as empty: a \"required\" message shows and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await fillBankForm(w, { bankEmirate: '   ' });
  await addAccountButton(page).click();
  await page.waitForTimeout(700);
  expect(await errorText(page, "bankEmirate"), 'a "required" message for spaces only').toMatch(/required/i);
  expect(await bankRows(page).count(), 'no account is added').toBe(0);
  expectNoWrites(w);
});
