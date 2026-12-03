import { test, expect, openAddEntity, typePill } from './_support/entity';

// New (live-UI review 2026-10-14). Buyer and Supplier are a pair: choosing one deselects the other, and clicking the chosen one again keeps it chosen.
test('BE-ADDENT-TYPE-02-ONLY-ONE-TYPE-SELECTED Choosing Buyer or Supplier selects exactly one of them at a time', async ({ page }) => {
  await openAddEntity(page);
  await typePill(page, 'Buyer').click();
  await expect(typePill(page, 'Buyer')).toHaveClass(/active/);
  await expect(typePill(page, 'Supplier')).not.toHaveClass(/active/);
  await typePill(page, 'Supplier').click();
  await expect(typePill(page, 'Supplier')).toHaveClass(/active/);
  await expect(typePill(page, 'Buyer')).not.toHaveClass(/active/);
  await typePill(page, 'Supplier').click();
  await expect(typePill(page, 'Supplier'), 'a second click does not clear the choice').toHaveClass(/active/);
  await expect(typePill(page, 'Buyer')).not.toHaveClass(/active/);
});
