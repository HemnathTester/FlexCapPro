import { test, expect, openAddEntity, fillAddEntity, addSubmit, wizardField, afterSubmitWizard } from './_support/entity';

// Manual: TC_ENT_DEFECT_02. Whatever the user entered in the Add New Entity pop-up must reach the onboarding wizard's Business Info step without loss or mix-up.
// LIVE: the app opens the wizard by itself (that redirect is BE-ENT-DEFECT-01); if it ever does not, the script opens it by address.
test('BE-ENT-DEFECT-02-ENTERED-DATA-CARRIED-INTO-WIZARD The Business Name, Address and City entered in the pop-up are pre-filled correctly in the wizard\'s Business Info step', async ({ page }) => {
  await openAddEntity(page);
  await fillAddEntity(page, { name: 'QA AUTOMATION SUPPLIER 01', address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  await addSubmit(page).click();
  await afterSubmitWizard(page);
  await expect(wizardField(page, 'businessLegalName')).toHaveValue('QA AUTOMATION SUPPLIER 01');
  await expect(wizardField(page, 'address1')).toHaveValue('PO-56 STREET, GYNE BUILDING');
  await expect(wizardField(page, 'address2'), 'Address Line 2 is not filled with the address').toHaveValue('');
  await expect(wizardField(page, 'city')).toHaveValue('DUBAI');
  await expect(wizardField(page, 'country')).toHaveValue('United Arab Emirates');
});
