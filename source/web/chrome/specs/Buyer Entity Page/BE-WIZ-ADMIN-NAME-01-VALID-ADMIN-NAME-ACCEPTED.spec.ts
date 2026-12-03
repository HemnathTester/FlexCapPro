import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_ADMIN_NAME_01. LIVE: Admin Name is a free-text field (letters only, at most 50), not a dropdown of existing admins.
test("BE-WIZ-ADMIN-NAME-01-VALID-ADMIN-NAME-ACCEPTED A valid Admin Name is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  await setValue(page, "adminName", "Dinesh");
  await touch(page, "adminName");
  expect(await valueOf(page, "adminName"), 'the value is kept').toBe("Dinesh");
  expect(await errorText(page, "adminName"), 'no validation message').toBe('');
  expectNoWrites(w);
});
