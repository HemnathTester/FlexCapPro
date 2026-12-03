import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, pickInvoice, withinThreshold, pastThreshold, MENU_ALL, mpNum, MP_PREFIX, invoiceState, invoiceData, payFilter, payRows, parseAmount } from './_support/payable';

// Manual: extra. Page-level review 2026-10-26 (Action column > three-dot menu). Read only.
test("BP-S14-PARTIAL-01-PARTIAL-AMOUNTS-0-A-NEGATIVE-MORE-THAN-THE-DUE-AMOUNT-10-5-AND-0-01-AR Partial amounts: 0, a negative, more than the due amount, 10.5 and 0.01 are refused (Make Payment stays disabled); 5 and the whole due amount are accepted", async ({ page }) => {
  test.setTimeout(6 * 60 * 1000);
  const { inv } = await pickInvoice(page, withinThreshold);
  const row = await findRow(page, inv.invoiceNumber);
  await openRowMenu(page, row);
  await menuItem(row, 'Make Payment').click();
  await paymentDialog(page).getByRole('button', { name: 'Proceed' }).click();
  const dlg = amountDialog(page);
  await expect(dlg).toBeVisible({ timeout: 20000 });
  await dlg.getByText('Partial Amount').click();
  const amt = dlg.locator('input[type=number]');
  const reason = dlg.locator('textarea');
  const pay = dlg.getByRole('button', { name: 'Make Payment' });
  await reason.fill('QA partial payment check');
  for (const v of ['0', '-5', '11', '10.5', '0.01', '']) { await amt.fill(v); await expect(pay, 'amount "' + v + '"').toBeDisabled(); }
  for (const v of ['5', '10', '1']) { await amt.fill(v); await expect(pay, 'amount ' + v).toBeEnabled(); }
  await dlg.getByRole('button', { name: 'Cancel' }).click();
});
