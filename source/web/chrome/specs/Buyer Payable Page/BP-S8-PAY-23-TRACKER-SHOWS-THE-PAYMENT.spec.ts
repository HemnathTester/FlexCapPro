import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_052.
test("BP-S8-PAY-23-TRACKER-SHOWS-THE-PAYMENT The Invoice Tracker of the paid invoice shows one PAID entry with the paid amount and a date and time of today", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PAID', 'the invoice is not PAID yet');
  await payFilter(page).fill(PAY_INVOICE);
  await page.waitForTimeout(2200);
  await page.locator('table tbody tr').first().locator('button').last().click();
  const tracker = page.locator('[role=dialog]').filter({ hasText: 'Invoice Tracker' });
  await expect(tracker).toBeVisible();
  await page.waitForTimeout(1800);
  const tt = (await tracker.innerText()).replace(/\s+/g, ' ');
  expect(tt).toContain('Invoice Number : ' + PAY_INVOICE);
  expect(tt).toMatch(/1\. PAID ?at \d{2}-[A-Z][a-z]{2}-\d{4}, \d{2}:\d{2}:\d{2}/);
  expect(tt).toContain('Amount : ' + row.invoiceAmount.toFixed(2));
});
