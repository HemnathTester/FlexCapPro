import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf } from './_support/wizard';

// Manual: TC_BANK_BRANCH_04.
test("SE-WIZ-BANK-BRANCH-04-BANK-BRANCH-MAX-LENGTH-ENFORCED Bank Branch cannot be longer than its limit of 100 characters", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await setValue(page, "bankBranch", 'A'.repeat(300));
  const shown = await valueOf(page, "bankBranch");
  const message = await errorText(page, "bankBranch");
  expect(shown.length <= 100 || message !== '', `the field must stop at 100 characters or show a message (it holds ${shown.length})`).toBe(true);
  expectNoWrites(w);
});
