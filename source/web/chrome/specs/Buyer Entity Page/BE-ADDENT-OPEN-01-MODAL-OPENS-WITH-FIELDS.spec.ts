import { test, expect, openEntity, addDialog, addField, addSubmit, currencyPill, typePill } from './_support/entity';

// Manual: TC_ADDENT_OPEN_01 (fields: Business Name, Business Email Address, Business Address, City, Currency).
// LIVE (2026-10-13): the pop-up has Business Name, Address, City, Currency and a Business Type (Buyer / Supplier) toggle, and NO e-mail field.
// The e-mail cases (BE-ADDENT-EMAIL-01 / 02) are blocked for that reason; whether the manual case is outdated or the field is missing needs the owner.
test('BE-ADDENT-OPEN-01-MODAL-OPENS-WITH-FIELDS Add Entity (top button and left menu) opens the Add New Entity pop-up with Business Name, Address, City, Currency and Business Type', async ({ page }) => {
  await openEntity(page);

  for (const entry of [page.locator('button', { hasText: 'Add Entity' }).first(), page.locator('aside').getByText('Add Entity')]) {
    await entry.click();
    await expect(addDialog(page)).toBeVisible();
    await expect(addDialog(page)).toContainText('Add New Entity');
    await expect(addField(page, 'businessLegalName')).toHaveAttribute('placeholder', 'Business Name *');
    await expect(addField(page, 'address')).toHaveAttribute('placeholder', 'Address *');
    await expect(addField(page, 'city')).toHaveAttribute('placeholder', 'City *');
    await expect(currencyPill(page)).toHaveText('AED');
    await expect(typePill(page, 'Buyer')).toBeVisible();
    await expect(typePill(page, 'Supplier')).toBeVisible();
    await expect(addSubmit(page), 'Add Entity stays disabled until the form is valid').toBeDisabled();
    await page.keyboard.press('Escape');
    await expect(addDialog(page)).toHaveCount(0);
  }
});
