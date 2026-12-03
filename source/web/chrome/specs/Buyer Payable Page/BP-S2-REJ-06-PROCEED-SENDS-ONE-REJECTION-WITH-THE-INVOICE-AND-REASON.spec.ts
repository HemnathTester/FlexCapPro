import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_025. The manual also expects the invoice to become REJECTED and leave Pending; that needs the real change and is not executed (owner decision 2026-10-22).
test("BP-S2-REJ-06-PROCEED-SENDS-ONE-REJECTION-WITH-THE-INVOICE-AND-REASON Proceed sends one PUT statusUpdate with the ticked invoice, the status REJECTION, the chosen reason and the Buyer (the request is answered locally: no invoice is rejected)", async ({ page }) => {
  const puts: string[] = [];
  await page.route(/invoice\/statusUpdate/, (route) => { puts.push(route.request().postData() ?? ''); return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ code: 200, status: 'SUCCESS', message: 'answered locally', data: null }) }); });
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
  await page.locator('.swal2-confirm').click();
  await expect.poll(() => puts.length, { timeout: 15000 }).toBe(1);
  const body = puts[0];
  expect(body).toContain('"invoices":["' + first + '"]');
  expect(body).toContain('"invoiceStatus":"REJECTION"');
  expect(body).toContain('"reasonType":"CASS shipment"');
  expect(body).toContain('"businessType":"BUYER"');
  expect(body).toContain('"businessId":' + BUYER_ID);
});
