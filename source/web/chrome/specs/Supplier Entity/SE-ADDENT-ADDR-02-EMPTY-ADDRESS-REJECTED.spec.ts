import { test, expect, openAddEntity, addErrors, addSubmit, fillAddEntity, touch } from './_support/entity';

// Manual: TC_ADDENT_ADDR_02. Live message: "Address is required."
test('SE-ADDENT-ADDR-02-EMPTY-ADDRESS-REJECTED An empty Address shows "Address is required." and the pop-up cannot be submitted', async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { name: 'QA AUTOMATION SUPPLIER 01', city: 'DUBAI', type: 'Supplier' });
  await touch(page, 'address');
  expect(await addErrors(page)).toContain('Address is required.');
  await expect(addSubmit(page)).toBeDisabled();
});
