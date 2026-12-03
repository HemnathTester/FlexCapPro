import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_022.
test("BP-S2-SEL-02-SELECTING-SEVERAL-PENDING-INVOICES-ENABLES-BULK-REJECT Ticking three Pending invoices keeps all three ticked and the reject dialog says \"Bulk action for selected invoices\"", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  for (let i = 0; i < 3; i++) await boxes.nth(i).check();
  await page.waitForTimeout(1200);
  expect(await page.locator('table tbody input[type=checkbox]:checked').count()).toBe(3);
  await page.locator('button', { hasText: 'INVOICE REJECT' }).first().click();
  await expect(page.locator('[role=dialog], .modal.show').first()).toContainText('Bulk action for selected invoices');
  await page.locator('[role=dialog] button, .modal.show button').filter({ hasText: /^\s*Cancel\s*$/ }).first().click();
});
