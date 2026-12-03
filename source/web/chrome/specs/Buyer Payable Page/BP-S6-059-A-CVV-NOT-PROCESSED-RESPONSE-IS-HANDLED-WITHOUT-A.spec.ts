import { test, expect, gridInvoice, invoiceData, openPayPage, fillPayForm, pressPay, acsAnswer, hppOf, PAY_INVOICE, ACS_YES } from './_support/payable';

// Manual: TC_PAY_059. Values from https://docs.geidea.net/docs/test-cards: Geidea test CVV 101 (CVV NOT_PROCESSED). The card is the Geidea test Mastercard; a failed answer pays nothing.
// If Geidea ever answers "success" the invoice would be paid for real (10 AED test invoice), so the script only runs with BP_GEIDEA_FAIL=yes and a fresh Pending invoice in BP_PAY_INVOICE.
test("BP-S6-059-A-CVV-NOT-PROCESSED-RESPONSE-IS-HANDLED-WITHOUT-A a CVV NOT_PROCESSED response is handled without a false 'approved' result", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: needs a Pending invoice that is still within its threshold');
  test.skip(process.env.BP_GEIDEA_FAIL !== 'yes', 'BP_GEIDEA_FAIL=yes is not set (the failure values could pay the invoice if Geidea answers success)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PENDING', 'the invoice is not Pending any more (it was paid)');
  const data = await invoiceData(page, PAY_INVOICE);
  const { ctx, page: pay, hpp } = await openPayPage(browser, data.paymentLink);
  await fillPayForm(hpp, {"cvv":"101"});
  await pressPay(hpp);
  await acsAnswer(pay, ACS_YES).catch(() => {});
  await pay.waitForTimeout(12000);
  const text = ((await hppOf(pay)?.locator('body').innerText().catch(() => '')) ?? (await pay.locator('body').innerText().catch(() => ''))).replace(/s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: 'Geidea says: ' + "NOT_PROCESSED" + ' expected; page shows: ' + text.slice(0, 400) });
  expect(text, 'no false approval').not.toMatch(/approved|successful|payment complete/i);
  await ctx.close();
  const after = await invoiceData(page, PAY_INVOICE);
  expect(after.status, 'the invoice is still Pending').toBe('PENDING');
  expect(after.paidAmount, 'nothing was charged').toBe(0);
});
