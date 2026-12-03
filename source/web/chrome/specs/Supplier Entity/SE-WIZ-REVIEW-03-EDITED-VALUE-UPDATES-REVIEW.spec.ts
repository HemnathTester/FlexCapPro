import { test, expect, openWizardAt, expectNoWrites, fld, setValue, proceed, addAccountButton, bankRows, reviewText } from './_support/wizard';

// Manual: TC_REVIEW_03.
test("SE-WIZ-REVIEW-03-EDITED-VALUE-UPDATES-REVIEW A value edited from the Review page shows updated on the Review page again", async ({ page }) => {
  const w = await openWizardAt(page, 'review');
  const links = page.locator('a.edit-link', { hasText: 'Edit' });
  const bankLink = page.locator('a.edit-link', { hasText: 'Edit' }).nth(4);
  await bankLink.click();
  await page.waitForTimeout(1200);
  await expect(fld(page, 'bankBranch').or(page.getByRole('button', { name: /Add Account/ })).first(), 'the bank step is showing').toBeVisible();
  // Edit the saved account, save, and walk forward to the review page again.
  await bankRows(page).first().locator('button[title=Edit]').click();
  await setValue(page, 'bankBranch', 'Updated Branch');
  await addAccountButton(page).click();
  await page.waitForTimeout(700);
  for (let i = 0; i < 6 && !(await page.getByText('Review & Submit Your Onboarding').isVisible().catch(() => false)); i++) { await proceed(w); }
  await expect(page.getByText('Review & Submit Your Onboarding')).toBeVisible();
  expect(await reviewText(page), 'the updated branch shows on the review page').toContain('Updated Branch');
  expect(await reviewText(page), 'other data is still there').toContain('Rehan Airlines LLC');
  expect(links).toBeTruthy();
  expectNoWrites(w);
});
