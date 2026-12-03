import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, pickInvoice, withinThreshold, pastThreshold, MENU_ALL, mpNum, MP_PREFIX, invoiceState, invoiceData, payFilter, payRows, parseAmount } from './_support/payable';

// Manual: extra. Page-level review 2026-10-26 (Action column > three-dot menu). Read only.
test("BP-S14-MAKEPAY-03-CHOOSING-PAY-FULL-AMOUNT-ENABLES-MAKE-PAYMENT-AND-ASKS-FOR-NO-AMOUNT-O Choosing Pay full amount enables Make Payment and asks for no amount or reason; choosing Partial Amount shows the amount and reason fields", async ({ page }) => {
  test.setTimeout(6 * 60 * 1000);
  const { inv } = await pickInvoice(page, withinThreshold);
  const row = await findRow(page, inv.invoiceNumber);
  await openRowMenu(page, row);
  await menuItem(row, 'Make Payment').click();
  await paymentDialog(page).getByRole('button', { name: 'Proceed' }).click();
  const dlg = amountDialog(page);
  await expect(dlg).toBeVisible({ timeout: 20000 });
  await dlg.getByText('Pay full amount').click();
  await expect(dlg.getByRole('button', { name: 'Make Payment' })).toBeEnabled();
  await expect(dlg.locator('input[type=number], textarea')).toHaveCount(0);
  await dlg.getByText('Partial Amount').click();
  await expect(dlg.locator('input[type=number][placeholder="Enter amount in AED"]')).toBeVisible();
  await expect(dlg.locator('textarea[placeholder="Enter reason for payment"]')).toBeVisible();
  await expect(dlg.getByRole('button', { name: 'Make Payment' })).toBeDisabled();
  await dlg.getByText('Pay full amount').click();
  await expect(dlg.locator('input[type=number], textarea')).toHaveCount(0);
  await dlg.getByRole('button', { name: 'Cancel' }).click();
});
