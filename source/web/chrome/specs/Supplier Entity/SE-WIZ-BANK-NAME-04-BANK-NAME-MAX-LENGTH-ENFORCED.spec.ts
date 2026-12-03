import { test, expect, openWizardAt, expectNoWrites, bankNameSelect } from './_support/wizard';

// Manual: TC_BANK_NAME_04.
test("SE-WIZ-BANK-NAME-04-BANK-NAME-MAX-LENGTH-ENFORCED A very long text in Bank Name is handled without selecting anything or breaking the page", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  const w = await openWizardAt(page, 'bank');
  await bankNameSelect(page).click();
  await bankNameSelect(page).locator('input[role=combobox]').fill('A'.repeat(300));
  await page.waitForTimeout(500);
  expect(await page.locator('.ng-dropdown-panel .ng-option:not(.ng-option-disabled)').count(), 'a 300-character text selects no bank').toBe(0);
  expect(pageErrors, 'no page error').toEqual([]);
  await page.keyboard.press('Escape');
  await expect(page.locator('#accountName'), 'the page still works').toBeVisible();
  expectNoWrites(w);
});
