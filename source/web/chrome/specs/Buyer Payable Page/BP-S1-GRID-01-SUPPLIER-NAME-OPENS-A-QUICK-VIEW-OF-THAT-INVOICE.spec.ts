import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case)
test("BP-S1-GRID-01-SUPPLIER-NAME-OPENS-A-QUICK-VIEW-OF-THAT-INVOICE Clicking the supplier name opens a Quick View with the invoice number, amounts, dates and status of that row", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Partially Settled" }).first().click();
  await page.waitForTimeout(3000);
  const row0 = page.locator('table tbody tr').first();
  const grid = (await payRows(page))[0];
  await row0.locator('td').nth(1).locator('span, a').first().click();
  const quick = page.locator('.quickview-dialog-wrapper');
  await expect(quick).toBeVisible({ timeout: 15000 });
  const qt = (await quick.innerText()).replace(/\s+/g, ' ');
  const qv = (label: string) => (qt.match(new RegExp(label + ':? ?(.*?)(?= [A-Z][A-Za-z .]+:|$)')) ?? [])[1]?.trim() ?? '';
  expect(qt).toContain('Quick View');
  expect(qt).toContain(grid['Business Name']);
  expect(qt.toLowerCase()).toContain(grid['Invoice Number'].toLowerCase());
  for (const label of ['Invoice No.', 'Invoice Date', 'Due Date', 'Invoice Generated', 'Threshold Date', 'Invoice Settled', 'Aging', 'Invoice Amount', 'Settled Amount', 'Due Amount', 'Credit Note', 'Agreed Pay Days', 'Invoice Overdue', 'Payment Status', 'Offline Paid Amount', 'Online Paid Amount', 'Reconciled Amount', 'Pending Reconciliation']) expect(qt, label).toContain(label);
  expect(parseAmount(qv('Invoice Amount'))).toBe(parseAmount(grid['Invoice Amount']));
  expect(parseAmount(qv('Settled Amount'))).toBe(parseAmount(grid['Settled Amount']));
  expect(qt).toContain('Payment Status: ' + grid['Payment Status']);
});
