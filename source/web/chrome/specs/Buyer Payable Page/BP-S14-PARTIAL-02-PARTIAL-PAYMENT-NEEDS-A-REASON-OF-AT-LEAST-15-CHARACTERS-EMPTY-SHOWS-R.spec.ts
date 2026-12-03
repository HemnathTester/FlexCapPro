import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, pickInvoice, withinThreshold, pastThreshold, MENU_ALL, mpNum, MP_PREFIX, invoiceState, invoiceData, payFilter, payRows, parseAmount } from './_support/payable';

// Manual: extra. Page-level review 2026-10-26 (Action column > three-dot menu). Read only.
test("BP-S14-PARTIAL-02-PARTIAL-PAYMENT-NEEDS-A-REASON-OF-AT-LEAST-15-CHARACTERS-EMPTY-SHOWS-R Partial payment needs a reason of at least 15 characters: empty shows \"Reason is required.\" and a short one \"Reason must be at least 15 characters long.\"", async ({ page }) => {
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
  await amt.fill('5');
  await reason.fill('');
  await expect(pay).toBeDisabled();
  await expect(dlg).toContainText('Reason is required.');
  await reason.fill('short');
  await expect(pay).toBeDisabled();
  await expect(dlg).toContainText('Reason must be at least 15 characters long.');
  await reason.fill('12345678901234');
  await expect(pay, '14 characters').toBeDisabled();
  await reason.fill('123456789012345');
  await expect(pay, '15 characters').toBeEnabled();
  await dlg.getByRole('button', { name: 'Cancel' }).click();
});
