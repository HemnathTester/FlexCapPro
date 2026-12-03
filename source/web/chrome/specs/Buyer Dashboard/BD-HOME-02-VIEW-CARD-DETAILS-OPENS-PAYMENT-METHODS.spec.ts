import { test, expect, openDashboard } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21).
test("BD-HOME-02-VIEW-CARD-DETAILS-OPENS-PAYMENT-METHODS VIEW CARD DETAILS on the banner opens the Payment Methods page", async ({ page }) => {
  await openDashboard(page);
  await page.getByText('VIEW CARD DETAILS').click();
  await expect(page).toHaveURL(/transaction/, { timeout: 20000 });
  await expect(page.getByText('Payment Methods')).toBeVisible();
  await expect(page.getByText('Manage your saved cards and add new currencies')).toBeVisible();
});
