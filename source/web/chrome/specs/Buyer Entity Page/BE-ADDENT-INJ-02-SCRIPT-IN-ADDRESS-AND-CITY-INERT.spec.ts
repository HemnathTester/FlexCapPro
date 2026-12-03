import { test, expect, openAddEntity, fillAddEntity, addSubmit, wizardField, afterSubmitWizard } from './_support/entity';

// New (live-UI review 2026-10-14). Same rule as BE-ADDENT-INJ-01 for the Address and City boxes: markup is kept as plain text, never runs, never becomes page markup.
const ADDRESS = '<img src=x onerror=alert(1)>';
const CITY = '<script>alert(2)</script>';

test('BE-ADDENT-INJ-02-SCRIPT-IN-ADDRESS-AND-CITY-INERT A script or image tag in Address and City runs nothing, is never rendered as markup and causes no error', async ({ page }) => {
  const dialogs: string[] = [];
  const pageErrors: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  page.on('pageerror', (e) => pageErrors.push(e.message));
  await openAddEntity(page);
  await fillAddEntity(page, { name: 'QA OK', address: ADDRESS, city: CITY, type: 'Supplier' });
  await addSubmit(page).click();
  await afterSubmitWizard(page);
  await page.waitForTimeout(1000);
  await expect(wizardField(page, 'address1'), 'Address is carried as plain text').toHaveValue(ADDRESS);
  // LIVE: the wizard City box only keeps letters (see BE-ADDENT-CITY-06): the markup characters are removed, never kept or run.
  expect(await wizardField(page, 'city').inputValue(), 'no markup characters survive in City').not.toMatch(/[<>]/);
  expect(await page.locator('img[src="x"]').count(), 'no injected image element').toBe(0);
  expect(await page.locator('script', { hasText: 'alert(2)' }).count(), 'no injected script element').toBe(0);
  const html = await page.locator('body').innerHTML();
  expect(html, 'the tags are escaped in the markup').not.toContain(ADDRESS);
  expect(html).not.toContain(CITY);
  expect(dialogs, 'no script may run').toEqual([]);
  expect(pageErrors).toEqual([]);
});
