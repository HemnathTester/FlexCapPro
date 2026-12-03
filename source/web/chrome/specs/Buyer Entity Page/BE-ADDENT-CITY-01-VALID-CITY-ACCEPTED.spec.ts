import { test, expect, openAddEntity, addField, addErrors, touch } from './_support/entity';

// Manual: TC_ADDENT_CITY_01 (City: Sydney). Nothing is submitted.
test('BE-ADDENT-CITY-01-VALID-CITY-ACCEPTED A valid City is accepted with no validation error', async ({ page }) => {
  await openAddEntity(page);
  await addField(page, 'city').fill('Sydney');
  await touch(page, 'city');
  await expect(addField(page, 'city')).toHaveValue('Sydney');
  expect((await addErrors(page)).filter((e) => /city/i.test(e))).toEqual([]);
});
