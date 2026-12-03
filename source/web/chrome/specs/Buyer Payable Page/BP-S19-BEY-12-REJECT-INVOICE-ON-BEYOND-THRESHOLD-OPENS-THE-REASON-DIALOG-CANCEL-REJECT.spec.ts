import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-12-REJECT-INVOICE-ON-BEYOND-THRESHOLD-OPENS-THE-REASON-DIALOG-CANCEL-REJECT Reject Invoice on Beyond Threshold opens the reason dialog; Cancel rejects nothing", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  const sent = await blockWrites(page);
  const b = await openBeyond(page);
  const inv = (b.invoices as any[]).find((i) => i.invoiceStatus === 'PENDING');
  test.skip(!inv, 'no Pending invoice on Beyond Threshold');
  await payFilter(page).fill(inv.invoiceNumber);
  const row = page.locator('table tbody tr', { hasText: inv.invoiceNumber }).first();
  await expect(row).toBeVisible({ timeout: 20000 });
  await openRowMenu(page, row);
  await menuItem(row, 'Reject Invoice').click();
  await expect(page.locator('select#reasonType')).toBeVisible({ timeout: 15000 });
  await page.getByRole('button', { name: 'Cancel' }).first().click();
  await expect(page.locator('select#reasonType')).toBeHidden({ timeout: 10000 });
  expect(sent).toEqual([]);
});
