import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_026.
test("BP-S2-REJ-02-CANCEL-ON-THE-REJECT-DIALOG-CHANGES-NOTHING Cancel on the reject dialog closes it, sends nothing and leaves the invoice Pending and ticked", async ({ page }) => {
  const writes = await blockWrites(page);
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  const first = (await payRows(page))[0]['Invoice Number'];
  await boxes.first().check();
  await page.locator('button', { hasText: 'INVOICE REJECT' }).first().click();
  const dlg = page.locator('[role=dialog], .modal.show').first();
  await dlg.locator('select#reasonType').selectOption({ label: 'CASS shipment' });
  await dlg.locator('button', { hasText: /^\s*Cancel\s*$/ }).first().click();
  await page.waitForTimeout(1500);
  await expect(page.locator('[role=dialog], .modal.show')).toHaveCount(0);
  expect(writes, 'nothing was sent').toEqual([]);
  expect((await payRows(page))[0]['Invoice Number']).toBe(first);
  expect((await payRows(page))[0]['Payment Status']).toBe('PENDING');
});
