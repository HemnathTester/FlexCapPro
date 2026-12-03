import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-02-THE-BEYOND-THRESHOLD-GRID-HAS-THE-14-COLUMNS-OF-THE-PAGE-WITH-BALANCE-AM The Beyond Threshold grid has the 14 columns of the page, with Balance Amount Due and Days Beyond Threshold but no Settled Amount or Invoice Settled Date", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  await openBeyond(page);
  const heads = (await page.locator('table thead th').allInnerTexts()).map((h) => h.replace(/\s+/g, ' ').trim()).filter(Boolean);
  for (const c of BEYOND_COLUMNS) expect(heads, c).toContain(c);
  expect(heads).toContain('Action');
  expect(heads).not.toContain('Settled Amount');
  expect(heads).not.toContain('Invoice Settled Date');
});
