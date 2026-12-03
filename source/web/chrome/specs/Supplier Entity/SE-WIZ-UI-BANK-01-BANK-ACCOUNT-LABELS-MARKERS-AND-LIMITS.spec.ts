import { test, expect, openWizardAt, expectNoWrites, fld, file, addAccountButton } from './_support/wizard';

// New (UI gap review 2026-10-14). Ground truth of the screen captured 2026-10-14: every mandatory field is marked with * in its placeholder, the optional one is not, and each box has its length limit.
test("SE-WIZ-UI-BANK-01-BANK-ACCOUNT-LABELS-MARKERS-AND-LIMITS Bank Account Details shows every field with its label, a * on each mandatory field (Swift/BIC has none) and the expected length limit", async ({ page }) => {
  const w = await openWizardAt(page, "bank");
  const fields: [string, string, string?][] = [["bankIdentifierNumber","IBAN *","25"],["accountNumber","Account Number *","40"],["accountName","Account Name *","50"],["bicCode","Swift/BIC Code"],["bankBranch","Bank Branch *","100"],["bankEmirate","Bank Emirate *","50"]];
  for (const [fcn, placeholder, max] of fields) {
    await expect.soft(fld(page, fcn), `${fcn} placeholder`).toHaveAttribute('placeholder', placeholder);
    if (max) await expect.soft(fld(page, fcn), `${fcn} length limit`).toHaveAttribute('maxlength', max);
  }
  await expect.soft(fld(page, 'accountCurrency').locator('option').first(), 'Account Currency label').toHaveText('Account Currency *');
  await expect.soft(fld(page, 'settlementCurrency').locator('option').first(), 'Settlement Currency label').toHaveText('Settlement Currency *');
  await expect.soft(page.locator('.file-placeholder').first(), 'Bank Letter hint').toContainText('Bank Letter * (Max size: 1 MB. Allowed formats: PDF, DOC, DOCX)');
  await expect.soft(addAccountButton(page), 'add button').toBeVisible();
  expectNoWrites(w);
});
