import { test, expect, openSupport, chooseCategory, subjectBox, queryBox, typeDropdown } from './_support/help';

// extra (page-level gap review 2026-10-21). LIVE: Technical Query sets the type "Login Issue" and the Subject "Login Issue"; back to Business Query sets "Others"; a typed query stays, a typed Subject is replaced.
test("BHS-RQ-SWITCHING-CATEGORY-KEEPS-THE-QUERY-AND-RESETS-TYPE-AND-SUBJECT Switching between Business Query and Technical Query keeps the typed query and sets the first type and its subject", async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await subjectBox(page).fill('typed subject');
  await queryBox(page).fill('typed query');
  await chooseCategory(page, 'Technical Query');
  await expect(typeDropdown(page)).toHaveText(/Login Issue/);
  await expect(subjectBox(page)).toHaveValue('Login Issue');
  await expect(queryBox(page)).toHaveValue('typed query');
  await chooseCategory(page, 'Business Query');
  await expect(typeDropdown(page)).toHaveText(/Others/);
  await expect(subjectBox(page)).toHaveValue('Others');
  await expect(queryBox(page)).toHaveValue('typed query');
});
