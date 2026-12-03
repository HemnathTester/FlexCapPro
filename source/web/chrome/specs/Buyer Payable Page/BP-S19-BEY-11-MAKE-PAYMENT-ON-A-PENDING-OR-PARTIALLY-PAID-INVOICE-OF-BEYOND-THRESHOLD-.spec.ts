import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-11-MAKE-PAYMENT-ON-A-PENDING-OR-PARTIALLY-PAID-INVOICE-OF-BEYOND-THRESHOLD- Make Payment on a Pending or Partially Paid invoice of Beyond Threshold is refused with \"You have crossed the threshold dates\" and nothing is charged", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  const sent = await blockWrites(page);
  const b = await openBeyond(page);
  for (const st of ['PENDING', 'PARTIALLY_PAID']) {
    const inv = (b.invoices as any[]).find((i) => i.invoiceStatus === st);
    if (!inv) continue;
    await payFilter(page).fill(inv.invoiceNumber);
    const row = page.locator('table tbody tr', { hasText: inv.invoiceNumber }).first();
    await expect(row).toBeVisible({ timeout: 20000 });
    await openRowMenu(page, row);
    await menuItem(row, 'Make Payment').click();
    const pop = page.locator('.swal2-popup, [role=dialog]').filter({ hasText: 'You have crossed the threshold dates' }).first();
    await expect(pop, st + ' ' + inv.invoiceNumber).toBeVisible({ timeout: 15000 });
    await pop.getByRole('button', { name: 'OK' }).click();
    await expect(pop).toBeHidden({ timeout: 10000 });
  }
  expect(sent.filter((s) => /order|payment/i.test(s))).toEqual([]);
});
