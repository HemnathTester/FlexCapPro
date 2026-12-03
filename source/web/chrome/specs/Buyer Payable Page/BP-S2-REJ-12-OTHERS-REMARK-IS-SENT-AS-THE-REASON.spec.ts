import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case)
test("BP-S2-REJ-12-OTHERS-REMARK-IS-SENT-AS-THE-REASON With the reason Others the written remark is sent as the reason (reasonType Others, reason = the remark; answered locally)", async ({ page }) => {
  const puts: string[] = [];
  await page.route(/invoice\/statusUpdate/, (route) => { puts.push(route.request().postData() ?? ''); return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ code: 200, status: 'SUCCESS', message: 'answered locally', data: null }) }); });
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  await boxes.first().check();
  await page.locator('button', { hasText: 'INVOICE REJECT' }).first().click();
  const dlg = page.locator('[role=dialog], .modal.show').first();
  const rejectBtn = dlg.locator('button', { hasText: /^\s*Reject\s*$/ }).first();
  await dlg.locator('select#reasonType').selectOption({ label: 'Others' });
  await dlg.locator('textarea, input[type=text]').first().fill('QA remark: wrong consignment');
  await rejectBtn.click();
  await page.locator('.swal2-confirm').click();
  await expect.poll(() => puts.length, { timeout: 15000 }).toBe(1);
  expect(puts[0]).toContain('"reasonType":"Others"');
  expect(puts[0]).toContain('QA remark: wrong consignment');
});
