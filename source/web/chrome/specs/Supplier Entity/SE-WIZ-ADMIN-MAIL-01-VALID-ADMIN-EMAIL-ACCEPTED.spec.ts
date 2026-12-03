import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// New (live-UI review 2026-10-14): the Account Admin step has an "Admin Email ID" box that the manual suite covers only for the pre-fill case.
test('SE-WIZ-ADMIN-MAIL-01-VALID-ADMIN-EMAIL-ACCEPTED A valid Admin Email ID is accepted with no validation error', async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  await setValue(page, 'adminEmailAddress', 'ok.user@qaautomation.com');
  await touch(page, 'adminEmailAddress');
  expect(await valueOf(page, 'adminEmailAddress'), 'the value is kept').toBe('ok.user@qaautomation.com');
  expect(await errorText(page, 'adminEmailAddress'), 'no validation message').toBe('');
  expectNoWrites(w);
});
