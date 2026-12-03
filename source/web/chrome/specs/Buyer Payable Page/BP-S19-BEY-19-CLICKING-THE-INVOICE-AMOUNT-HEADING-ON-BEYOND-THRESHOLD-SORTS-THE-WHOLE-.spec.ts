import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-19-CLICKING-THE-INVOICE-AMOUNT-HEADING-ON-BEYOND-THRESHOLD-SORTS-THE-WHOLE- Clicking the Invoice Amount heading on Beyond Threshold sorts the whole list by amount, ascending first", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  await openBeyond(page);
  const head = page.locator('table thead th').filter({ hasText: 'Invoice Amount' }).first();
  await head.click();
  await page.waitForTimeout(2500);
  const asc = (await payRows(page)).map((r) => parseAmount(r['Invoice Amount']));
  expect(asc).toEqual([...asc].sort((x, y) => x - y));
  await head.click();
  await page.waitForTimeout(2500);
  const desc = (await payRows(page)).map((r) => parseAmount(r['Invoice Amount']));
  expect(desc).toEqual([...desc].sort((x, y) => y - x));
});
