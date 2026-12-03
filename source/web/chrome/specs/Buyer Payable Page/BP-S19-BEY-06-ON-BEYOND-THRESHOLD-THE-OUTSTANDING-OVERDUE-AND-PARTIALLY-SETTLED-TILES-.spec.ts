import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-06-ON-BEYOND-THRESHOLD-THE-OUTSTANDING-OVERDUE-AND-PARTIALLY-SETTLED-TILES- On Beyond Threshold the Outstanding, Overdue and Partially Settled tiles show the number of rows they filter to @known-defect", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  await openBeyond(page);
  const bad: string[] = [];
  for (const label of ['Partially Settled', 'Outstanding Invoices', 'Overdue Invoices']) {
    const tile = page.locator('.custom-metric-card').filter({ hasText: label }).first();
    const n = parseAmount((await tile.innerText()).replace(label, '').trim());
    await tile.click();
    await page.waitForTimeout(2500);
    const s = await payShowing(page);
    if (s.total !== n) bad.push(label + ': tile ' + n + ' but ' + s.total + ' rows');
  }
  expect(bad).toEqual([]);
});
