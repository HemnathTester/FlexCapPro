import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_029.
test("BP-S2-REJ-01-REASON-TYPE-LIST-HAS-THE-SIX-DOCUMENTED-REASONS The \"Select Reason Type *\" list offers Rate dispute, Weight dispute, CASS shipment, Service not requested, Delivery not complete and Others", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  await boxes.first().check();
  await page.locator('button', { hasText: 'INVOICE REJECT' }).first().click();
  const dlg = page.locator('[role=dialog], .modal.show').first();
  await expect(dlg).toContainText('Invoice Reject');
  const options = (await dlg.locator('select#reasonType option').allInnerTexts()).map((t) => t.trim());
  expect(options).toEqual(['-- Select Reason Type --', 'Rate dispute', 'Weight dispute', 'CASS shipment', 'Service not requested', 'Delivery not complete', 'Others']);
  await dlg.locator('button', { hasText: /^\s*Cancel\s*$/ }).first().click();
});
