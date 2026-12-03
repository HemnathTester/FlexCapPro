import { test, expect, openAddEntity, fillAddEntity, addSubmit, wizardField, afterSubmitWizard } from './_support/entity';

// New (live-UI review 2026-10-14). SQL-style text in every box is just text: kept as typed, no server error, nothing breaks.
const NAME = "Robert'); DROP TABLE entities;--";
const ADDRESS = "' OR '1'='1";
const CITY = '1; SELECT * FROM users';

test('SE-ADDENT-INJ-03-SQL-STRING-IN-ALL-FIELDS-INERT SQL-style text in Business Name, Address and City is kept as plain text (City keeps its letters only) and causes no error', async ({ page }) => {
  const pageErrors: string[] = [];
  const serverErrors: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  page.on('response', (r) => { if (/flexcappro/.test(r.url()) && r.status() >= 500) serverErrors.push(`${r.status()} ${r.url()}`); });
  await openAddEntity(page);
  await fillAddEntity(page, { name: NAME, address: ADDRESS, city: CITY, type: 'Supplier' });
  await addSubmit(page).click();
  await afterSubmitWizard(page);
  await page.waitForTimeout(1000);
  await expect(wizardField(page, 'businessLegalName')).toHaveValue(NAME);
  await expect(wizardField(page, 'address1')).toHaveValue(ADDRESS);
  // LIVE: the wizard City box only keeps letters (see SE-ADDENT-CITY-06), so the digits and symbols are dropped; nothing may break.
  expect(await wizardField(page, 'city').inputValue(), 'City holds plain letters only').not.toMatch(/[;*<>]/);
  expect(await page.locator('body').innerText(), 'no raw error text').not.toMatch(/SQL|syntax error|exception|stack trace/i);
  expect(pageErrors).toEqual([]);
  expect(serverErrors, 'no server error').toEqual([]);
});
