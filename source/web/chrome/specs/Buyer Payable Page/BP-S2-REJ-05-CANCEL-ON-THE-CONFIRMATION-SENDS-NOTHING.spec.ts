import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_026.
test("BP-S2-REJ-05-CANCEL-ON-THE-CONFIRMATION-SENDS-NOTHING Cancel on the \"Are you sure\" confirmation sends nothing and the invoice stays Pending", async ({ page }) => {
  const writes = await blockWrites(page);
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  const first = (await payRows(page))[0]['Invoice Number'];
  await boxes.first().check();
  await page.locator('button', { hasText: 'INVOICE REJECT' }).first().click();
  const dlg = page.locator('[role=dialog], .modal.show').first();
  const rejectBtn = dlg.locator('button', { hasText: /^\s*Reject\s*$/ }).first();
  await dlg.locator('select#reasonType').selectOption({ label: 'CASS shipment' });
  await rejectBtn.click();
  await page.locator('.swal2-cancel').click();
  await page.waitForTimeout(1500);
  expect(writes, 'nothing was sent').toEqual([]);
  await page.keyboard.press('Escape');
  const row = (await payRows(page))[0];
  expect(row['Invoice Number']).toBe(first);
  expect(row['Payment Status']).toBe('PENDING');
});
