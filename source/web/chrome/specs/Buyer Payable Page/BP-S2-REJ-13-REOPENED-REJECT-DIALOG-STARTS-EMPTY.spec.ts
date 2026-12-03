import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case)
test("BP-S2-REJ-13-REOPENED-REJECT-DIALOG-STARTS-EMPTY After choosing a reason and pressing Cancel, opening the reject dialog again starts with no reason chosen and Reject disabled", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  await boxes.first().check();
  await page.locator('button', { hasText: 'INVOICE REJECT' }).first().click();
  const dlg = page.locator('[role=dialog], .modal.show').first();
  const rejectBtn = dlg.locator('button', { hasText: /^\s*Reject\s*$/ }).first();
  await dlg.locator('select#reasonType').selectOption({ label: 'CASS shipment' });
  await dlg.locator('button', { hasText: /^\s*Cancel\s*$/ }).first().click();
  await expect(page.locator('[role=dialog], .modal.show')).toHaveCount(0);
  await page.locator('button', { hasText: 'INVOICE REJECT' }).first().click();
  const again = page.locator('[role=dialog], .modal.show').first();
  expect(await again.locator('select#reasonType').inputValue(), 'no reason chosen').toBe('');
  await expect(again.locator('button', { hasText: /^\s*Reject\s*$/ }).first()).toBeDisabled();
  await again.locator('button', { hasText: /^\s*Cancel\s*$/ }).first().click();
});
