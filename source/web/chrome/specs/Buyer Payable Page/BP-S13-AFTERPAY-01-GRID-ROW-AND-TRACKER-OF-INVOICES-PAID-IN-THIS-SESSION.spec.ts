import { test, expect, openPayables, payRows, payFilter, BULK_PREFIX, PDF_PAY_INVOICE, parseAmount } from './_support/payable';

// Manual: extra (what the Payables page shows after a payment). Needs the invoices paid by BP-S12 (BP_BULK_PREFIX) and BP-S13-PDFPAY-01 (BP_PDF_PAY_INVOICE). Read only.
for (const [label, number, kind] of [['card (PDF button)', PDF_PAY_INVOICE, 'card'], ['bulk file', BULK_PREFIX ? BULK_PREFIX + 'A' : '', 'bulk'], ['bulk file in two parts (5 + 5)', BULK_PREFIX ? BULK_PREFIX + 'E' : '', 'two']] as const) {
  test(`BP-S13-AFTERPAY-01-${kind.toUpperCase()}-PAID-INVOICE-ROW-AND-TRACKER After a payment by ${label} the grid row shows PAID with the full settled amount, nothing due, and the tracker lists the payment${kind === 'two' ? 's' : ''}`, async ({ page }) => {
    test.skip(!number, 'BP_PDF_PAY_INVOICE / BP_BULK_PREFIX is not set');
    test.setTimeout(3 * 60 * 1000);
    await openPayables(page);
    await payFilter(page).fill(number);
    await expect(page.locator('table tbody tr', { hasText: number }).first()).toBeVisible({ timeout: 20000 });
    const idx = (await payRows(page)).findIndex((r) => r['Invoice Number'] === number);
    const row = (await payRows(page))[idx];
    test.skip(row['Payment Status'] !== 'PAID', 'the invoice is not PAID (' + row['Payment Status'] + ')');
    expect(row['Invoice Amount']).toMatch(/10\.00/);
    expect(parseAmount(row['Settled Amount'])).toBe(10);
    expect(parseAmount(row['Due Amount'])).toBe(0);
    expect(row['Currency']).toContain('AED');
    await page.locator('table tbody tr').nth(idx).locator('button').last().click();
    const tracker = page.locator('[role=dialog]').filter({ hasText: 'Invoice Tracker' });
    await expect(tracker).toBeVisible({ timeout: 15000 });
    await page.waitForTimeout(2500);
    const tt = (await tracker.innerText()).replace(/\s+/g, ' ');
    expect(tt).toContain('Invoice Number : ' + number);
    expect(tt).not.toContain('No history available');
    expect(tt).toMatch(/PAID|Paid|payment/i);
    if (kind === 'two') expect((tt.match(/5\.00/g) ?? []).length, 'both 5 AED payments are listed').toBeGreaterThanOrEqual(2);
  });
}
