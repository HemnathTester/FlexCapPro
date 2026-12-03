import { test, expect, openDashboard, section } from './_support/dash';
// Manual: TC_BPAID_DETAILS_01. LIVE: the link opens the whole Payables grid (all statuses), not a list of settled invoices only.
test("BD-PAID-05-ALL-DETAILS-OPENS-THE-INVOICE-LIST All Details on the Invoice Settled block opens the full invoice list (Payables) @known-defect", async ({ page }) => {
  await openDashboard(page);
  await section(page, 'invoiceSettled').getByText('All Details').click();
  await expect(page).toHaveURL(/payables/, { timeout: 20000 });
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 30000 });
});
