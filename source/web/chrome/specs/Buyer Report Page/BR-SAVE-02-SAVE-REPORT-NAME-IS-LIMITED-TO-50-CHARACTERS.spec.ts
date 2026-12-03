import { test, expect, openReports, saveDialog } from './_support/report';

// Manual: extra (live-UI review).
test("BR-SAVE-02-SAVE-REPORT-NAME-IS-LIMITED-TO-50-CHARACTERS The Save Report name box takes at most 50 characters", async ({ page }) => {
  await openReports(page);
  await page.getByRole('button', { name: 'Save Report' }).first().click();
  const input = saveDialog(page).getByPlaceholder('Enter Report Name');
  await expect(input).toHaveAttribute('maxlength', '50');
  await input.fill('N'.repeat(60));
  expect((await input.inputValue()).length, 'cut at 50').toBeLessThanOrEqual(50);
});
