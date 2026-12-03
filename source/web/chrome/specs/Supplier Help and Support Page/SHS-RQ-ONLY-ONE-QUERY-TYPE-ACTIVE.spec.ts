import { test, expect, openSupport, chooseType, chooseCategory, typeDropdown } from './_support/help';

// Manual: TC_QTYPE_03. Choosing another type replaces the first; only one category and one type are active.
test('SHS-RQ-ONLY-ONE-QUERY-TYPE-ACTIVE Choosing a second query type replaces the first; only one type and one category are active', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await chooseType(page, 'Bank Account Update');
  await expect(typeDropdown(page)).toHaveText(/Bank Account Update/);
  await chooseType(page, 'Transaction Error');
  await expect(typeDropdown(page)).toHaveText(/Transaction Error/);
  await expect(typeDropdown(page)).not.toHaveText(/Bank Account Update/);
  await expect(page.locator('button.pill-btn')).toHaveCount(1);
  await expect(page.locator('button.nav-link_.active')).toHaveCount(1);

  await chooseCategory(page, 'Technical Query');
  await expect(page.locator('button.nav-link_.active')).toHaveCount(1);
  await expect(page.locator('button.nav-link_.active')).toHaveText('Technical Query');
  await expect(typeDropdown(page)).toHaveText(/Login Issue/);
});
