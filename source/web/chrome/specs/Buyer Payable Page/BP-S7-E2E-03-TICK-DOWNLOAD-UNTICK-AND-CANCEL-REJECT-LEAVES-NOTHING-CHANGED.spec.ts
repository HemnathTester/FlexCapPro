import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra (end to end). Page-level gap review 2026-10-23 (no manual case)
test("BP-S7-E2E-03-TICK-DOWNLOAD-UNTICK-AND-CANCEL-REJECT-LEAVES-NOTHING-CHANGED Tick an invoice, download it, untick it, open and cancel the reject dialog: the grid, the tiles and the data are unchanged and nothing was sent but the download", async ({ page }) => {
  const writes: string[] = [];
  await page.route(/middleware/, (route) => { const r = route.request(); if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.method()) && !/invoice\/filter|scan-for-malware|download-invoice-files/.test(r.url())) { writes.push(r.method() + ' ' + new URL(r.url()).pathname); return route.abort(); } return route.continue(); });
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  const tilesBefore = await page.locator('.custom-metric-card').allInnerTexts();
  const first = (await payRows(page))[0]['Invoice Number'];
  await boxes.first().check();
  await Promise.all([page.waitForEvent('download', { timeout: 40000 }), page.locator('button', { hasText: 'DOWNLOAD' }).first().click()]);
  await boxes.first().uncheck();
  await expect(page.locator('button', { hasText: 'INVOICE REJECT' })).toHaveCount(0);
  await boxes.first().check();
  await page.locator('button', { hasText: 'INVOICE REJECT' }).first().click();
  const dlg = page.locator('[role=dialog], .modal.show').first();
  await dlg.locator('select#reasonType').selectOption({ label: 'Rate dispute' });
  await dlg.locator('button', { hasText: /^\s*Cancel\s*$/ }).first().click();
  expect(writes, 'nothing was changed').toEqual([]);
  expect(await page.locator('.custom-metric-card').allInnerTexts()).toEqual(tilesBefore);
  expect((await payRows(page))[0]['Invoice Number']).toBe(first);
  expect((await payRows(page))[0]['Payment Status']).toBe('PENDING');
});
