import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, pickInvoice, withinThreshold, pastThreshold, MENU_ALL, mpNum, MP_PREFIX, invoiceState, invoiceData, payFilter, payRows, parseAmount } from './_support/payable';

// Manual: extra. Page-level review 2026-10-26 (Action column > three-dot menu). Read only.
test("BP-S14-MENU-05-THE-THREE-DOT-MENU-CLOSES-WHEN-THE-DOTS-ARE-CLICKED-AGAIN The three-dot menu closes when the dots are clicked again", async ({ page }) => {
  test.setTimeout(6 * 60 * 1000);
  const { inv } = await pickInvoice(page, withinThreshold);
  const row = await findRow(page, inv.invoiceNumber);
  await openRowMenu(page, row);
  await row.locator('td').last().locator('i.pi-ellipsis-v').first().click();
  await expect(row.locator('td').last().locator('ul.info-list-dropdown')).toHaveCount(0);
});
