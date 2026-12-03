import { test, expect, openWizard, expectNoWrites, fld } from './_support/wizard';

// New (live-UI review 2026-10-14). The Business Name, Address and City typed in the Add New Entity pop-up are kept in the browser session, so a refresh of the wizard does not lose them.
test('SE-WIZ-NAV-03-REFRESH-KEEPS-POPUP-DRAFT-VALUES Refreshing the onboarding wizard keeps the Business Name, Address Line 1 and City from the Add New Entity pop-up', async ({ page }) => {
  const w = await openWizard(page);
  await expect(page.locator('#businessLegalNameInput')).toHaveValue('QA AUTOMATION SUPPLIER 01');
  await page.reload();
  await expect(page.locator('#businessLegalNameInput')).toBeVisible({ timeout: 20000 });
  await expect(page.locator('#businessLegalNameInput'), 'Business Name kept').toHaveValue('QA AUTOMATION SUPPLIER 01');
  await expect(fld(page, 'address1'), 'Address Line 1 kept').toHaveValue('PO-56 STREET, GYNE BUILDING');
  await expect(fld(page, 'city'), 'City kept').toHaveValue('DUBAI');
  expectNoWrites(w);
});
