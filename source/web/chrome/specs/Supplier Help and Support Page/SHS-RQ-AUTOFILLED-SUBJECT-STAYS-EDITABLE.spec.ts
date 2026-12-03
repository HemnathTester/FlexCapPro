import { test, expect, openSupport, chooseType, subjectBox, counters } from './_support/help';

// Manual: TC_RQFLOW_03.
test('SHS-RQ-AUTOFILLED-SUBJECT-STAYS-EDITABLE After the Subject is auto-filled from the query type it accepts manual edits and keeps them', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await chooseType(page, 'Card Update/Card Queries');
  await expect(subjectBox(page)).toHaveValue('Card Update/Card Queries');
  await expect(subjectBox(page)).toBeEditable();

  await subjectBox(page).fill('My custom subject');
  await expect(subjectBox(page)).toHaveValue('My custom subject');
  await subjectBox(page).press('End');
  await subjectBox(page).pressSequentially(' v2');
  await expect(subjectBox(page)).toHaveValue('My custom subject v2');
  expect((await counters(page))[0]).toBe('20/50 characters');

  // Focus moving elsewhere does not overwrite the edit.
  await page.locator('textarea[name=message]').click();
  await expect(subjectBox(page)).toHaveValue('My custom subject v2');
});
