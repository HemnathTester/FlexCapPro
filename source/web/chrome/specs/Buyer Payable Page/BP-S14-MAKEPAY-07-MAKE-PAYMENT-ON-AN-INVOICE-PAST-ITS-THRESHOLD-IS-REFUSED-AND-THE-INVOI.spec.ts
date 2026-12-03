import { test, expect, findRow, openRowMenu, menuItem, pickInvoice, pastThreshold, MENU_ALL, invoiceState, blockWrites } from './_support/payable';

// Manual: owner rule: no payment after the threshold days. Corrected 2026-10-31: the threshold is counted from the date the invoice was raised on FlexCap (Invoice Raised on FCP + agreed days), not from the invoice date. Read only: a really old Pending invoice, nothing is sent.
test("BP-S14-MAKEPAY-07-MAKE-PAYMENT-ON-AN-INVOICE-PAST-ITS-THRESHOLD-IS-REFUSED-AND-THE-INVOI Make Payment on a Pending invoice past its threshold is refused with \"You have crossed the threshold dates\" and nothing is charged", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const sent = await blockWrites(page);
  const { inv } = await pickInvoice(page, pastThreshold);
  expect(inv, 'a Pending invoice past its threshold exists').toBeTruthy();
  const row = await findRow(page, inv.invoiceNumber);
  await openRowMenu(page, row);
  await menuItem(row, 'Make Payment').click();
  const pop = page.locator('.swal2-popup, [role=dialog]').filter({ hasText: 'You have crossed the threshold dates' }).first();
  await expect(pop, inv.invoiceNumber + ' threshold ' + String(inv.thresholdDate).slice(0, 10)).toBeVisible({ timeout: 15000 });
  await pop.getByRole('button', { name: 'OK' }).click();
  await expect(pop).toBeHidden({ timeout: 10000 });
  expect(sent.filter((s) => /order|payment/i.test(s))).toEqual([]);
  expect((await invoiceState(page, inv.invoiceNumber)).status).toBe('PENDING');
});
