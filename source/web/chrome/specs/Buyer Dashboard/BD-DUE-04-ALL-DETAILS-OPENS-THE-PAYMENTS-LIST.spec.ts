import { test, expect, openDashboard, section } from './_support/dash';
// Manual: TC_BPAYDUE_DETAILS_01.
test("BD-DUE-04-ALL-DETAILS-OPENS-THE-PAYMENTS-LIST All Details on Payments Due opens the full payments list (Payables) @known-defect", async ({ page }) => {
  await openDashboard(page);
  await section(page, 'paymentDue').getByText('All Details').click();
  await expect(page).toHaveURL(/payables/, { timeout: 20000 });
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 30000 });
});
