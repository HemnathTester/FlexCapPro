import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, pickInvoice, withinThreshold, pastThreshold, MENU_ALL, mpNum, MP_PREFIX, invoiceState, invoiceData, payFilter, payRows, parseAmount } from './_support/payable';

// Manual: extra. Page-level review 2026-10-26 (Action column > three-dot menu). Read only.
test("BP-S14-MAKEPAY-02-AFTER-PROCEED-THE-SELECT-AMOUNT-TO-PAY-DIALOG-SHOWS-THE-INVOICE-NUMBER After Proceed the Select Amount to Pay dialog shows the invoice number and the total, discounted and due amounts of that invoice with Pay full amount (the default) and Partial Amount", async ({ page }) => {
  test.setTimeout(6 * 60 * 1000);
  const { inv } = await pickInvoice(page, withinThreshold);
  const data = await invoiceData(page, inv.invoiceNumber);
  const row = await findRow(page, inv.invoiceNumber);
  await openRowMenu(page, row);
  await menuItem(row, 'Make Payment').click();
  await paymentDialog(page).getByRole('button', { name: 'Proceed' }).click();
  const dlg = amountDialog(page);
  await expect(dlg).toBeVisible({ timeout: 20000 });
  const t = (await dlg.innerText()).replace(/\s+/g, ' ');
  expect(t).toContain('Select Amount to Pay');
  expect(t).toContain('Invoice #' + inv.invoiceNumber);
  expect(t).toContain('Total amount: ' + data.totalAmount + ' ' + data.currency);
  expect(t).toContain('Discounted amount: 0 ' + data.currency);
  expect(t).toContain('Due amount: ' + data.amount + ' ' + data.currency);
  await expect(dlg.getByText('Pay full amount')).toBeVisible();
  await expect(dlg.getByText('Partial Amount')).toBeVisible();
  expect(await dlg.locator('input[type=radio]:checked').evaluateAll((e: any[]) => e.map((x) => x.value)), 'the full amount is the default option').toEqual(['totalPayment']);
  await expect(dlg.getByRole('button', { name: 'Make Payment' })).toBeEnabled();
  await dlg.getByRole('button', { name: 'Cancel' }).click();
  await expect(dlg).toHaveCount(0);
  expect((await invoiceState(page, inv.invoiceNumber)).status).toBe('PENDING');
});
