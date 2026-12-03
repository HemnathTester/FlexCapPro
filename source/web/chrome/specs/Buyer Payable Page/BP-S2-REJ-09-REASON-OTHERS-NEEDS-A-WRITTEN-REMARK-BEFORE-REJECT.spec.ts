import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra.
test("BP-S2-REJ-09-REASON-OTHERS-NEEDS-A-WRITTEN-REMARK-BEFORE-REJECT Choosing the reason Others asks for a written remark and Reject stays disabled until one is typed", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  await boxes.first().check();
  await page.locator('button', { hasText: 'INVOICE REJECT' }).first().click();
  const dlg = page.locator('[role=dialog], .modal.show').first();
  const rejectBtn = dlg.locator('button', { hasText: /^\s*Reject\s*$/ }).first();
  await dlg.locator('select#reasonType').selectOption({ label: 'Others' });
  await page.waitForTimeout(800);
  await expect(rejectBtn, 'disabled with Others alone').toBeDisabled();
  const remark = dlg.locator('textarea, input[type=text]').first();
  await expect(remark, 'a remark box appears').toBeVisible();
  await remark.fill('QA remark: wrong consignment');
  await expect(rejectBtn, 'enabled once a remark is typed').toBeEnabled();
  await dlg.locator('button', { hasText: /^\s*Cancel\s*$/ }).first().click();
});
