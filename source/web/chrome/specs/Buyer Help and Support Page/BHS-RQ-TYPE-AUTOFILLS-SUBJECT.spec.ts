import { test, expect, openSupport, chooseCategory, chooseType, subjectBox, BUSINESS_TYPES, TECHNICAL_TYPES } from './_support/help';

// Manual: TC_RQFLOW_02 (editable: TC_RQFLOW_03, one active type: TC_QTYPE_03, counter: TC_SUBJECT_01 have their own scenarios).
test('BHS-RQ-TYPE-AUTOFILLS-SUBJECT Choosing any Business or Technical query type fills the Subject with that type name', async ({ page }) => {
  await openSupport(page, 'Raise Query');

  for (const type of BUSINESS_TYPES.slice(1)) {
    await chooseType(page, type);
    await expect(subjectBox(page), `Subject after choosing "${type}"`).toHaveValue(type);
  }

  await chooseCategory(page, 'Technical Query');
  for (const type of TECHNICAL_TYPES.slice(1)) {
    await chooseType(page, type);
    await expect(subjectBox(page), `Subject after choosing "${type}"`).toHaveValue(type);
  }
});
