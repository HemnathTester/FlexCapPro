import { test, expect, openWizardAt, expectNoWrites } from './_support/wizard';

// New (live-UI review 2026-10-14). Answering "Yes" to Sanctions question B opens the warning "Application Will Be Rejected" (a Yes to a PEP or Sanctions question rejects the application outright).
test("SE-WIZ-COMP-06-YES-TO-SANCTIONS-B-SHOWS-REJECTION-WARNING Answering Yes to Sanctions question B shows the \"Application Will Be Rejected\" warning", async ({ page }) => {
  const w = await openWizardAt(page, 'comp');
  const yes = page.locator('input[formcontrolname=sanctionB]').nth(0);
  await yes.locator('xpath=..').click();
  const popup = page.locator('.swal2-popup:visible');
  await expect(popup).toContainText('Application Will Be Rejected');
  await expect(popup).toContainText('outright rejection');
  await popup.getByRole('button', { name: 'I Understand' }).click();
  await expect(popup, 'the warning closes').toHaveCount(0);
  expectNoWrites(w);
});
