import { test, expect, openWizardAt, expectNoWrites, bankNameSelect } from './_support/wizard';

// New (live-UI review 2026-10-14). The Bank Name list is searchable: typing narrows it to the banks that contain the typed text.
test('SE-WIZ-BANK-SEARCH-01-TYPING-FILTERS-BANK-LIST Typing in the Bank Name list narrows it to the matching banks', async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await bankNameSelect(page).click();
  const options = page.locator('.ng-dropdown-panel .ng-option');
  await expect(options.first()).toBeVisible();
  const all = await options.count();
  await bankNameSelect(page).locator('input[type=text]').fill('abu dhabi');
  await page.waitForTimeout(500);
  const shown = await options.allInnerTexts();
  expect(shown.length, 'fewer banks than the full list').toBeLessThan(all);
  expect(shown.length, 'at least one match').toBeGreaterThan(0);
  for (const s of shown) expect(s.toLowerCase(), 'every bank shown matches the text').toContain('abu dhabi');
  expectNoWrites(w);
});
