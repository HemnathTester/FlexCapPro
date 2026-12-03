import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, pickInvoice, withinThreshold, pastThreshold, MENU_ALL, mpNum, MP_PREFIX, invoiceState, invoiceData, payFilter, payRows, parseAmount } from './_support/payable';

// Manual: extra. Page-level review 2026-10-26 (Action column > three-dot menu). Read only.
test("BP-S14-MAKEPAY-01-MAKE-PAYMENT-ASKS-FOR-CONFIRMATION-THAT-THE-SAVED-CARD-WILL-BE-CHARGED Make Payment asks for confirmation that the saved card will be charged and Cancel and the close icon pay nothing", async ({ page }) => {
  test.setTimeout(6 * 60 * 1000);
  const { inv } = await pickInvoice(page, withinThreshold);
  const row = await findRow(page, inv.invoiceNumber);
  const writes: string[] = [];
  page.on('request', (r) => { if (/middleware/.test(r.url()) && r.method() !== 'GET' && !/notification|scan-for|invoice\/filter/.test(r.url())) writes.push(r.method() + ' ' + new URL(r.url()).pathname); });
  for (const how of ['Cancel', 'close']) {
    await openRowMenu(page, row);
    await menuItem(row, 'Make Payment').click();
    const dlg = paymentDialog(page);
    await expect(dlg).toBeVisible({ timeout: 10000 });
    const t = (await dlg.innerText()).replace(/\s+/g, ' ');
    expect(t).toContain("Are you sure you want to proceed with the payment for this invoice? Upon clicking 'Proceed', the payment will be charged to your saved card, if one is available in our system.");
    await expect(dlg.getByRole('button', { name: 'Proceed' })).toBeVisible();
    await expect(dlg.getByRole('button', { name: 'Cancel' })).toBeVisible();
    if (how === 'Cancel') await dlg.getByRole('button', { name: 'Cancel' }).click(); else await dlg.getByText('×').first().click();
    await expect(dlg).toHaveCount(0);
  }
  expect(writes, 'nothing is sent').toEqual([]);
  expect((await invoiceState(page, inv.invoiceNumber)).status).toBe('PENDING');
});
