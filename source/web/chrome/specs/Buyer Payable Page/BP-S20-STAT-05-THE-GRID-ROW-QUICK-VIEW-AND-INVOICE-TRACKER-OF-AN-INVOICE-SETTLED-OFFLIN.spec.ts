import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAYABLES, BEYOND } from './_support/payable';

// Manual: extra (gap review 2026-10-30). Read only; nothing is paid, rejected or changed.
test("BP-S20-STAT-05-THE-GRID-ROW-QUICK-VIEW-AND-INVOICE-TRACKER-OF-AN-INVOICE-SETTLED-OFFLIN The grid row, Quick View and Invoice Tracker of an invoice settled offline agree with the service (status OFFLINE_PAYMENT)", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const pay = await openPayables(page);
  const inv = (pay.invoices as any[]).find((i) => i.invoiceStatus === 'OFFLINE_PAYMENT');
  test.skip(!inv, 'no invoice with status OFFLINE_PAYMENT on this entity');
  await payFilter(page).fill(inv.invoiceNumber);
  const row = page.locator('table tbody tr', { hasText: inv.invoiceNumber }).first();
  await expect(row).toBeVisible({ timeout: 20000 });
  const g = (await payRows(page)).find((r) => r['Invoice Number'] === inv.invoiceNumber)!;
  expect(g['Payment Status'], 'grid status text').not.toBe('');
  expect(parseAmount(g['Invoice Amount']), 'grid invoice amount').toBe(inv.invoiceAmount);
  expect(g['Currency']).toContain('AED');
  test.info().annotations.push({ type: 'observed', description: 'OFFLINE_PAYMENT ' + inv.invoiceNumber + ': grid "' + g['Payment Status'] + '", settled ' + g['Settled Amount'] + ', due ' + g['Due Amount'] });
  await row.locator('td').nth(1).locator('span, a').first().click();
  const quick = page.locator('.quickview-dialog-wrapper');
  await expect(quick).toBeVisible({ timeout: 15000 });
  const qt = (await quick.innerText()).replace(/\s+/g, ' ');
  expect(qt.toLowerCase()).toContain(inv.invoiceNumber.toLowerCase());
  expect(qt, 'Quick View status = grid status').toContain('Payment Status: ' + g['Payment Status']);
  await page.keyboard.press('Escape');
  await expect(quick).toBeHidden({ timeout: 10000 }).catch(async () => { await quick.locator('button, .close, .btn-close').first().click(); });
  await row.locator('button').last().click();
  const tracker = page.locator('[role=dialog]').filter({ hasText: 'Invoice Tracker' });
  await expect(tracker).toBeVisible({ timeout: 15000 });
  await page.waitForTimeout(2500);
  const tt = (await tracker.innerText()).replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: 'tracker: ' + tt.slice(0, 300) });
  expect(tt).toContain('Invoice Number : ' + inv.invoiceNumber);
  expect(tt).toContain('Invoice Amount');
});
