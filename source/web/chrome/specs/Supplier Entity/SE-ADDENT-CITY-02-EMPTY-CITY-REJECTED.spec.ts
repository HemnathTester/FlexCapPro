import { test, expect, openAddEntity, addErrors, addSubmit, fillAddEntity, touch } from './_support/entity';

// Manual: TC_ADDENT_CITY_02. Live message: "City is required."
test('SE-ADDENT-CITY-02-EMPTY-CITY-REJECTED An empty City shows "City is required." and the pop-up cannot be submitted', async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { name: 'QA AUTOMATION SUPPLIER 01', address: 'PO-56 STREET, GYNE BUILDING', type: 'Supplier' });
  await touch(page, 'city');
  expect(await addErrors(page)).toContain('City is required.');
  await expect(addSubmit(page)).toBeDisabled();
});
