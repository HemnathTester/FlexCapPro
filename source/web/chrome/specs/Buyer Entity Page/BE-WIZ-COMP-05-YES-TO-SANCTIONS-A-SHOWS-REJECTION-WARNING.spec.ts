import { test, expect, openWizardAt, expectNoWrites } from './_support/wizard';

// New (live-UI review 2026-10-14). Answering "Yes" to Sanctions question A opens the warning "Application Will Be Rejected" (a Yes to a PEP or Sanctions question rejects the application outright).
test("BE-WIZ-COMP-05-YES-TO-SANCTIONS-A-SHOWS-REJECTION-WARNING Answering Yes to Sanctions question A shows the \"Application Will Be Rejected\" warning", async ({ page }) => {
  const w = await openWizardAt(page, 'comp');
  const yes = page.locator('input[formcontrolname=sanctionA]').nth(0);
  await yes.locator('xpath=..').click();
  const popup = page.locator('.swal2-popup:visible');
  await expect(popup).toContainText('Application Will Be Rejected');
  await expect(popup).toContainText('outright rejection');
  await popup.getByRole('button', { name: 'I Understand' }).click();
  await expect(popup, 'the warning closes').toHaveCount(0);
  expectNoWrites(w);
});
