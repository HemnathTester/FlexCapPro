import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, invoiceState, invoiceData, payFilter, payRows, parseAmount, bulkUpload, bulkCsv, hppOf, openPayPage, UPLOAD, ymd } from './_support/payable';
const G1 = process.env.BP_G1 ?? '';
const G2 = process.env.BP_G2 ?? '';
const g = (tag: string) => (/^G[A-D]$/.test(tag) ? G1 : G2) + tag;

// Manual: extra (pay link after a partial payment, past threshold). Gap review 2026-10-28 (Buyer Payable Page). Does not change data.
test("BP-S16-LINK-02-THE-PAY-LINK-OF-A-PARTIALLY-PAID-INVOICE-THAT-IS-PAST-ITS-THRESHOLD-IS The pay link of a Partially Paid invoice that is past its threshold is refused with Payment Link Error", async ({ page, browser }) => {
  test.setTimeout(8 * 60 * 1000);
  const pay = await openPayables(page);
  const inv = (pay.invoices as any[]).find((i) => i.invoiceStatus === 'PARTIALLY_PAID' && i.pendingAmount > 0);
  expect(inv, 'a Partially Paid invoice exists').toBeTruthy();
  const d = await invoiceData(page, inv.invoiceNumber);
  test.skip(String(inv.thresholdDate).slice(0, 10) >= ymd(new Date()), 'the partially paid invoice is still within its threshold');
  const ctx = await browser.newContext({ baseURL: process.env.BASE_URL });
  const p = await ctx.newPage();
  await p.goto(d.paymentLink);
  await expect(p.getByText('Payment Link Error')).toBeVisible({ timeout: 40000 });
  await expect(p.getByText('Unable to start payment for this invoice')).toBeVisible();
  await ctx.close();
});
