import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_024.
test("BP-S2-REJ-04-REJECT-ASKS-FOR-CONFIRMATION-WITH-PROCEED-AND-CANCEL Choosing CASS shipment and pressing Reject asks \"Are you sure you want to reject this selected invoices ?\" with Proceed and Cancel and sends nothing yet", async ({ page }) => {
  const writes = await blockWrites(page);
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  await boxes.first().check();
  await page.locator('button', { hasText: 'INVOICE REJECT' }).first().click();
  const dlg = page.locator('[role=dialog], .modal.show').first();
  const rejectBtn = dlg.locator('button', { hasText: /^\s*Reject\s*$/ }).first();
  await dlg.locator('select#reasonType').selectOption({ label: 'CASS shipment' });
  await rejectBtn.click();
  const pop = page.locator('.swal2-popup');
  await expect(pop).toBeVisible();
  expect((await pop.innerText()).replace(/\s+/g, ' ')).toContain('Are you sure you want to reject this selected invoices ?');
  await expect(page.locator('.swal2-confirm')).toHaveText(/Proceed/);
  await expect(page.locator('.swal2-cancel')).toHaveText(/Cancel/);
  expect(writes, 'nothing is sent before Proceed').toEqual([]);
  await page.locator('.swal2-cancel').click();
});
