import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-09B-BEYOND-THRESHOLD-NEXT-MOVES-TO-ROWS-11-TO-20-WITH-OTHER-INVOICES-PREVIOU Beyond Threshold: Next moves to rows 11 to 20 with other invoices, Previous comes back, and the last page ends at the total", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  const b = await openBeyond(page);
  const first = (await payRows(page))[0]['Invoice Number'];
  await page.locator('.page-nav-btn').nth(2).click();
  await page.waitForTimeout(2500);
  const s = await payShowing(page);
  expect(s).toMatchObject({ from: 11, to: 20, total: b.invoices.length });
  expect((await payRows(page))[0]['Invoice Number']).not.toBe(first);
  await page.locator('.page-nav-btn').nth(1).click();
  await page.waitForTimeout(2500);
  expect((await payRows(page))[0]['Invoice Number']).toBe(first);
  await page.locator('.page-nav-btn').last().click();
  await page.waitForTimeout(2500);
  const l = await payShowing(page);
  expect(l.to).toBe(b.invoices.length);
});
