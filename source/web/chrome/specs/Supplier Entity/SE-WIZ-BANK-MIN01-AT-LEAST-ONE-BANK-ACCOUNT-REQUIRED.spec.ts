import { test, expect, openWizardAt, expectNoWrites, allErrors, proceed, advanced } from './_support/wizard';

// Manual: TC_BANK_MIN01.
test("SE-WIZ-BANK-MIN01-AT-LEAST-ONE-BANK-ACCOUNT-REQUIRED With no bank account added the step cannot be completed and a message asks for one", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  const before = w.saves.length;
  await proceed(w);
  const message = [...(await allErrors(page)), ...(await page.locator('.swal2-popup:visible').allInnerTexts())].join(' | ');
  expect(advanced(w, before), 'the step cannot be completed without a bank account').toBe(false);
  expect(message, 'a message asks for an account').toMatch(/account/i);
  expectNoWrites(w);
});
