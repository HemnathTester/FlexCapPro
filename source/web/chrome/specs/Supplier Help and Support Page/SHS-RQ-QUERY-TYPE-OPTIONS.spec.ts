import { test, expect, openSupport, chooseCategory, dropdownOptions, typeDropdown, BUSINESS_TYPES, TECHNICAL_TYPES } from './_support/help';

// Manual: TC_QTYPE_01 (the live app splits the types into Business and Technical categories).
test('SHS-RQ-QUERY-TYPE-OPTIONS Business and Technical categories list exactly their documented query types, each with its own default', async ({ page }) => {
  await openSupport(page, 'Raise Query');

  await expect(typeDropdown(page)).toHaveText(/Others/);
  expect(await dropdownOptions(page)).toEqual(BUSINESS_TYPES);

  await chooseCategory(page, 'Technical Query');
  await expect(page.locator('button.nav-link_.active')).toHaveText('Technical Query');
  await expect(typeDropdown(page), 'Technical defaults to its first type').toHaveText(/Login Issue/);
  expect(await dropdownOptions(page)).toEqual(TECHNICAL_TYPES);

  await chooseCategory(page, 'Business Query');
  await expect(typeDropdown(page), 'switching back restores the Business default').toHaveText(/Others/);
});
