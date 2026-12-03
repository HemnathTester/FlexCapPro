import { test, expect, openAddEntity, addField, addErrors, addSubmit, fillAddEntity, touch } from './_support/entity';

// Manual: TC_ADDENT_NAME_02. Live message: "Business Name is required" (no full stop, unlike the Address and City messages). Nothing is submitted.
test('BE-ADDENT-NAME-02-EMPTY-BUSINESS-NAME-REJECTED An empty Business Name shows "Business Name is required" and the pop-up cannot be submitted', async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  await touch(page, 'businessLegalName');
  expect(await addErrors(page)).toContain('Business Name is required');
  await expect(addSubmit(page)).toBeDisabled();
  await expect(addField(page, 'businessLegalName')).toHaveValue('');
});
