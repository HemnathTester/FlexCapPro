import { test, expect, openAddEntity, addField, addErrors, touch } from './_support/entity';

// Manual: TC_ADDENT_NAME_01 (Business Name: MILTON BUYERS). Nothing is submitted.
test('BE-ADDENT-NAME-01-VALID-BUSINESS-NAME-ACCEPTED A valid Business Name is accepted with no validation error', async ({ page }) => {
  await openAddEntity(page);
  await addField(page, 'businessLegalName').fill('MILTON BUYERS');
  await touch(page, 'businessLegalName');
  await expect(addField(page, 'businessLegalName')).toHaveValue('MILTON BUYERS');
  expect(await addErrors(page), 'no Business Name error').not.toContain('Business Name is required');
  expect((await addErrors(page)).filter((e) => /name/i.test(e))).toEqual([]);
});
