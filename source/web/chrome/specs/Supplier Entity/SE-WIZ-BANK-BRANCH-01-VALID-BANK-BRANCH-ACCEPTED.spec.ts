import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BANK_BRANCH_01.
test("SE-WIZ-BANK-BRANCH-01-VALID-BANK-BRANCH-ACCEPTED A valid Bank Branch is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await setValue(page, "bankBranch", "Sheikh Zayed Road Branch");
  await touch(page, "bankBranch");
  expect(await valueOf(page, "bankBranch"), 'the value is kept').toBe("Sheikh Zayed Road Branch");
  expect(await errorText(page, "bankBranch"), 'no validation message').toBe('');
  expectNoWrites(w);
});
