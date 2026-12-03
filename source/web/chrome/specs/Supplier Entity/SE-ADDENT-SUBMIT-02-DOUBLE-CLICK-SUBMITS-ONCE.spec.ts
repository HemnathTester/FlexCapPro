import { test, expect, openAddEntity, fillAddEntity, addSubmit } from './_support/entity';

// New (live-UI review 2026-10-14). A double-click on Add Entity must behave like a single click: the onboarding wizard opens once and Back returns to the Entity page.
// KNOWN DEFECT (UAT): after a double-click the user stays on the Entity page and no wizard opens at all (see KI-SE-015). Nothing is created in UAT.
test('SE-ADDENT-SUBMIT-02-DOUBLE-CLICK-SUBMITS-ONCE A double-click on Add Entity opens the onboarding wizard once, like a single click, and Back returns to the Entity page @known-defect', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  await openAddEntity(page);
  await fillAddEntity(page, { name: 'QA AUTOMATION SUPPLIER 01', address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  await addSubmit(page).dblclick();
  await expect(page, 'the wizard opens, as after a single click').toHaveURL(/onBoarding/i, { timeout: 20000 });
  expect(await page.locator('#businessLegalNameInput').count(), 'one wizard on the page').toBe(1);
  await page.goBack();
  await expect(page, 'one Back returns to the Entity page (one history entry was added)').toHaveURL(/\/entity/);
  expect(pageErrors).toEqual([]);
});
