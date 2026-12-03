import { test, expect, openSupport, chooseCategory, dropdownOptions, typeDropdown, sendButton } from './_support/help';

// Manual: TC_QTYPE_02 expects "Query Type is required" when left unselected. LIVE: the type can never be unselected: "Others" (Business) or
// "Login Issue" (Technical) is always preselected and the list has no blank entry, so the field cannot be left empty.
test('BHS-RQ-QUERY-TYPE-ALWAYS-SELECTED Query Type always has a selection and the list has no blank entry, so it can never be left empty', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await expect(typeDropdown(page)).toHaveText(/\S/);
  await expect(typeDropdown(page)).toHaveText(/Others/);
  expect((await dropdownOptions(page)).every((o) => o.length > 0), 'no blank option in Business list').toBe(true);

  await chooseCategory(page, 'Technical Query');
  await expect(typeDropdown(page)).toHaveText(/Login Issue/);
  expect((await dropdownOptions(page)).every((o) => o.length > 0), 'no blank option in Technical list').toBe(true);

  await expect(sendButton(page), 'an untouched form is still not sendable').toBeDisabled();
});
