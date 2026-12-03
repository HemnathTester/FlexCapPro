import { test, expect, openAddEntity, addField, addErrors, touch } from './_support/entity';

// Manual: TC_ADDENT_ADDR_01 (Business Address: PO-56 STREET, GYNE BUILDING). Nothing is submitted.
test('SE-ADDENT-ADDR-01-VALID-ADDRESS-ACCEPTED A valid Address is accepted with no validation error', async ({ page }) => {
  await openAddEntity(page);
  await addField(page, 'address').fill('PO-56 STREET, GYNE BUILDING');
  await touch(page, 'address');
  await expect(addField(page, 'address')).toHaveValue('PO-56 STREET, GYNE BUILDING');
  expect((await addErrors(page)).filter((e) => /address/i.test(e))).toEqual([]);
});
