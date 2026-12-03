import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-10-THE-THREE-DOT-MENU-ON-BEYOND-THRESHOLD-PENDING-OFFERS-MAKE-PAYMENT-AND-R The three-dot menu on Beyond Threshold: Pending offers Make Payment and Reject Invoice, Partially Paid offers Make Payment, a disputed invoice has no menu", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  const b = await openBeyond(page);
  const pick = (st: string) => (b.invoices as any[]).find((i) => i.invoiceStatus === st);
  const seen: string[] = [];
  for (const [st, want] of [['PENDING', ['Make Payment', 'Reject Invoice']], ['PARTIALLY_PAID', ['Make Payment']], ['DISPUTED', []]] as const) {
    const inv = pick(st);
    if (!inv) { seen.push(st + ': none in the list'); continue; }
    await payFilter(page).fill(inv.invoiceNumber);
    const row = page.locator('table tbody tr', { hasText: inv.invoiceNumber }).first();
    await expect(row).toBeVisible({ timeout: 20000 });
    const dots = row.locator('td').last().locator('i.pi-ellipsis-v');
    const items = (await dots.count()) ? await openRowMenu(page, row) : [];
    test.info().annotations.push({ type: 'observed', description: st + ' ' + inv.invoiceNumber + ': ' + (items.join(' / ') || 'no menu') });
    expect(items, st).toEqual(want);
  }
  expect(seen).toEqual([]);
});
