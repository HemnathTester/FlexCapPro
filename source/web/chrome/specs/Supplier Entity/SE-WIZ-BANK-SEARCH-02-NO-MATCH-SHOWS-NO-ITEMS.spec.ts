import { test, expect, openWizardAt, expectNoWrites, bankNameSelect } from './_support/wizard';

// New (live-UI review 2026-10-14). Searching for a bank that does not exist shows "No items found" and picks nothing.
test('SE-WIZ-BANK-SEARCH-02-NO-MATCH-SHOWS-NO-ITEMS Searching for a bank that does not exist shows "No items found" and nothing is selected', async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await bankNameSelect(page).click();
  await bankNameSelect(page).locator('input[type=text]').fill('zzzzqqqq');
  await expect(page.locator('.ng-dropdown-panel')).toContainText('No items found');
  expect(await page.locator('.ng-dropdown-panel .ng-option:not(.ng-option-disabled)').count(), 'no bank can be picked').toBe(0);
  await page.keyboard.press('Escape');
  await expect(bankNameSelect(page)).toContainText('Bank Name');
  expectNoWrites(w);
});
