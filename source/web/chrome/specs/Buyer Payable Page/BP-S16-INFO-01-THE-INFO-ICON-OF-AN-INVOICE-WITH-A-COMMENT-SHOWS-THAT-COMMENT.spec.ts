import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, invoiceState, invoiceData, payFilter, payRows, parseAmount, bulkUpload, bulkCsv, hppOf, openPayPage, UPLOAD, ymd } from './_support/payable';
const G1 = process.env.BP_G1 ?? '';
const G2 = process.env.BP_G2 ?? '';
const g = (tag: string) => (/^G[A-D]$/.test(tag) ? G1 : G2) + tag;

// Manual: extra (info icon). Gap review 2026-10-28 (Buyer Payable Page). Does not change data.
test("BP-S16-INFO-01-THE-INFO-ICON-OF-AN-INVOICE-WITH-A-COMMENT-SHOWS-THAT-COMMENT The info icon of an invoice with a comment shows that comment", async ({ page, browser }) => {
  test.setTimeout(8 * 60 * 1000);
  const pay = await openPayables(page);
  const inv = (pay.invoices as any[]).find((i) => i.comments && String(i.comments).trim());
  test.skip(!inv, 'no invoice of this Buyer has a comment');
  const row = await findRow(page, inv.invoiceNumber);
  await row.locator('i.bi-info-circle').first().hover();
  await page.waitForTimeout(800);
  await row.locator('i.bi-info-circle').first().click();
  await page.waitForTimeout(1200);
  const t = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(t).toContain(String(inv.comments).trim().slice(0, 20));
});
