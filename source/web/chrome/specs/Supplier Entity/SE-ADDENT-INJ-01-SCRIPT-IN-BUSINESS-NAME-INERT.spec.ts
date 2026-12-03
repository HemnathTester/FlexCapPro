import { test, expect, openAddEntity, fillAddEntity, addSubmit, addField, wizardField, afterSubmitWizard } from './_support/entity';

// Manual: TC_ADDENT_INJ_01. A script in Business Name must never run and never be rendered as markup, and no server error may appear. The pop-up only stores
// a draft in the browser (nothing reaches UAT). LIVE: the text is accepted as plain text and carried to the wizard, where it stays inert.
const PAYLOAD = '<script>alert(1)</script>';

test('SE-ADDENT-INJ-01-SCRIPT-IN-BUSINESS-NAME-INERT A script in Business Name runs nothing, is never rendered as markup and causes no error', async ({ page }) => {
  const dialogs: string[] = [];
  const pageErrors: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  page.on('pageerror', (e) => pageErrors.push(e.message));
  await openAddEntity(page);
  await fillAddEntity(page, { name: PAYLOAD, address: 'PO-56 STREET, GYNE BUILDING', city: 'DUBAI', type: 'Supplier' });
  await expect(addField(page, 'businessLegalName')).toHaveValue(PAYLOAD);
  await addSubmit(page).click();
  await afterSubmitWizard(page);
  await page.waitForTimeout(1000);
  await expect(wizardField(page, 'businessLegalName'), 'the text is carried into the wizard as plain text').toHaveValue(PAYLOAD);
  expect(await page.locator('script', { hasText: 'alert(1)' }).count(), 'no injected script element').toBe(0);
  expect(await page.locator('body').innerHTML(), 'payload is escaped in the page markup').not.toContain(PAYLOAD);
  expect(dialogs, 'no script may run').toEqual([]);
  expect(pageErrors).toEqual([]);
});
