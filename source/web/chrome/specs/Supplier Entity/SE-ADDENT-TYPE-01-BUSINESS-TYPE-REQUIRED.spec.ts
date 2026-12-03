import { test, expect, openAddEntity, fillAddEntity, addSubmit, typePill } from './_support/entity';

// New (live-UI review 2026-10-14). Business Type (Buyer / Supplier) is a required choice with no default: with Business Name, Address and City filled but no type chosen
// Add Entity stays disabled; choosing either type enables it.
test('SE-ADDENT-TYPE-01-BUSINESS-TYPE-REQUIRED Add Entity stays disabled until a Business Type (Buyer or Supplier) is chosen', async ({ page }) => {
  await openAddEntity(page);
  await expect(typePill(page, 'Buyer')).not.toHaveClass(/active/);
  await expect(typePill(page, 'Supplier')).not.toHaveClass(/active/);
  await fillAddEntity(page, { name: 'QA OK', address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI' });
  await expect(addSubmit(page), 'no type chosen').toBeDisabled();
  await typePill(page, 'Buyer').click();
  await expect(addSubmit(page), 'Buyer chosen').toBeEnabled();
});
