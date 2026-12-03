import { test, expect, openPayables, payFilter, mpNum, MP_PREFIX } from './_support/payable';

// Manual: extra (Invoice Tracker after Make Payment). Read only. Needs the invoices paid by BP-S14-MAKEPAY-04 (MPA, in full) and MAKEPAY-05/06 (MPC, 5 + 5), BP_MP_PREFIX.
for (const [tag, label, amounts] of [['MPA', 'in full (10)', ['10.00']], ['MPC', 'in two parts (5 + 5)', ['5.00', '5.00']]] as const) {
  test(`BP-S18-FX-02-${tag}-THE-TRACKER-OF-AN-INVOICE-PAID-WITH-MAKE-PAYMENT-${tag === 'MPA' ? 'IN-FULL' : 'IN-TWO-PARTS'} The Invoice Tracker of an invoice paid with Make Payment ${label} lists ${amounts.length === 1 ? 'the payment' : 'both payments'} with date and amount`, async ({ page }) => {
    test.skip(!MP_PREFIX, 'BP_MP_PREFIX is not set');
    test.setTimeout(3 * 60 * 1000);
    const n = mpNum(tag);
    await openPayables(page);
    await payFilter(page).fill(n);
    const row = page.locator('table tbody tr', { hasText: n }).first();
    await expect(row).toBeVisible({ timeout: 20000 });
    await row.locator('button').last().click();
    const tracker = page.locator('[role=dialog]').filter({ hasText: 'Invoice Tracker' });
    await expect(tracker).toBeVisible({ timeout: 15000 });
    await page.waitForTimeout(2500);
    const tt = (await tracker.innerText()).replace(/\s+/g, ' ');
    console.log('tracker ' + n + ': ' + tt);
    expect(tt).toContain('Invoice Number : ' + n);
    expect(tt).not.toContain('No history available');
    for (const a of amounts) expect(tt).toContain('Amount : ' + a);
    expect((tt.match(/Amount : /g) ?? []).length, 'one history entry per payment').toBeGreaterThanOrEqual(amounts.length);
    expect(tt).toMatch(/26-Oct-2026/);
  });
}
