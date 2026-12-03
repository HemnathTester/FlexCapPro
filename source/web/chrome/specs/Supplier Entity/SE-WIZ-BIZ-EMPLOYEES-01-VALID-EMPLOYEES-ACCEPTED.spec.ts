import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// New (live-UI review 2026-10-14): the Business Info step has a "Number of Employees" box that the manual suite does not cover.
test("SE-WIZ-BIZ-EMPLOYEES-01-VALID-EMPLOYEES-ACCEPTED A valid Number of Employees is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "numberOfEmployees", "10");
  await touch(page, "numberOfEmployees");
  expect(await valueOf(page, "numberOfEmployees"), 'the value is kept').toBe("10");
  expect(await errorText(page, "numberOfEmployees"), 'no validation message').toBe('');
  expectNoWrites(w);
});
