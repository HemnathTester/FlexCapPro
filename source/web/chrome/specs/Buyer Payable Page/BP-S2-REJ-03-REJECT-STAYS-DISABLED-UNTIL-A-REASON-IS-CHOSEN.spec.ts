import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_023.
test("BP-S2-REJ-03-REJECT-STAYS-DISABLED-UNTIL-A-REASON-IS-CHOSEN In the reject dialog the Reject button is disabled until a reason type is chosen and enabled once one is", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  await boxes.first().check();
  await page.locator('button', { hasText: 'INVOICE REJECT' }).first().click();
  const dlg = page.locator('[role=dialog], .modal.show').first();
  const rejectBtn = dlg.locator('button', { hasText: /^\s*Reject\s*$/ }).first();
  await expect(rejectBtn, 'disabled without a reason').toBeDisabled();
  await dlg.locator('select#reasonType').selectOption({ label: 'Rate dispute' });
  await expect(rejectBtn, 'enabled with a reason').toBeEnabled();
  await dlg.locator('select#reasonType').selectOption({ label: '-- Select Reason Type --' });
  await expect(rejectBtn, 'disabled again when the reason is cleared').toBeDisabled();
  await dlg.locator('button', { hasText: /^\s*Cancel\s*$/ }).first().click();
});
