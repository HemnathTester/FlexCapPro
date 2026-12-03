import { test, expect, openAddEntity, fillAddEntity, addSubmit } from './_support/entity';

// New (live-UI review 2026-10-14). Business Name needs at least 3 characters: "AB" cannot be submitted, "ABC" can. (Address and City accept a single character.)
test('BE-ADDENT-NAME-06-BUSINESS-NAME-MINIMUM-LENGTH A Business Name of 2 characters cannot be submitted and one of 3 characters can', async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  await fillAddEntity(page, { name: 'AB' });
  await expect(addSubmit(page), '2 characters').toBeDisabled();
  await fillAddEntity(page, { name: 'ABC' });
  await expect(addSubmit(page), '3 characters').toBeEnabled();
  await fillAddEntity(page, { name: 'A' });
  await expect(addSubmit(page), '1 character').toBeDisabled();
});
