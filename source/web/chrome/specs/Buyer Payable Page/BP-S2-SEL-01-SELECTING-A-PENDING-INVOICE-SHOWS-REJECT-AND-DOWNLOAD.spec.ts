import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_021.
test("BP-S2-SEL-01-SELECTING-A-PENDING-INVOICE-SHOWS-REJECT-AND-DOWNLOAD Ticking one Pending invoice shows INVOICE REJECT and DOWNLOAD, and unticking it hides them", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  await expect(page.locator('button', { hasText: 'INVOICE REJECT' }).first()).toHaveCount(0);
  await boxes.first().check();
  await expect(page.locator('button', { hasText: 'INVOICE REJECT' }).first()).toBeVisible();
  await expect(page.locator('button', { hasText: 'DOWNLOAD' }).first()).toBeVisible();
  await boxes.first().uncheck();
  await expect(page.locator('button', { hasText: 'INVOICE REJECT' })).toHaveCount(0);
});
