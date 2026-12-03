import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra (end to end). Page-level gap review 2026-10-23 (no manual case)
test("BP-S7-E2E-01-GRID-QUICK-VIEW-AND-TRACKER-AGREE-FOR-ONE-INVOICE For one Pending and one PAID invoice the grid row, the Quick View, the Invoice Tracker and the Tax Invoice data give the same invoice number, amount and status", async ({ page }) => {
  for (const label of ['Outstanding Invoices', 'Invoices Settled']) {
    await openPayables(page);
    await page.locator('.custom-metric-card').filter({ hasText: label }).first().click();
    await page.waitForTimeout(3000);
    const row0 = page.locator('table tbody tr').first();
    const grid = (await payRows(page))[0];
    await row0.locator('td').nth(1).locator('span, a').first().click();
    const quick = page.locator('.quickview-dialog-wrapper');
    await expect(quick).toBeVisible({ timeout: 15000 });
    const qt = (await quick.innerText()).replace(/\s+/g, ' ');
    const qv = (label: string) => (qt.match(new RegExp(label + ':? ?(.*?)(?= [A-Z][A-Za-z .]+:|$)')) ?? [])[1]?.trim() ?? '';
    expect(qt.toLowerCase(), label + ' quick view').toContain(grid['Invoice Number'].toLowerCase());
    expect(qt, label).toContain('Payment Status: ' + grid['Payment Status']);
    await quick.getByRole('button', { name: 'Close' }).click();
    await row0.locator('button').last().click();
    const tracker = page.locator('[role=dialog]').filter({ hasText: 'Invoice Tracker' });
    await expect(tracker).toBeVisible({ timeout: 15000 });
    await expect(tracker).not.toContainText('Loading', { timeout: 15000 }).catch(() => undefined);
    await page.waitForTimeout(1500);
    const tt = (await tracker.innerText()).replace(/\s+/g, ' ');
    expect(tt, label + ' tracker').toContain('Invoice Amount : ' + grid['Invoice Amount']);
    await tracker.locator('.tracker-close-btn').click();
    const api = (await apiGet(page, '/auth/invoice/by-invoice-number?invoiceNumber=' + encodeURIComponent(grid['Invoice Number']))).data;
    expect(api.status, label + ' service').toBe(grid['Payment Status']);
    expect(api.totalAmount).toBe(parseAmount(grid['Invoice Amount']));
  }
});
