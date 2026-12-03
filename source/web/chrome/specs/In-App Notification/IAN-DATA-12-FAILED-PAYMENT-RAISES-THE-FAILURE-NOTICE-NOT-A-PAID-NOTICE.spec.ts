import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_038.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-12-FAILED-PAYMENT-RAISES-THE-FAILURE-NOTICE-NOT-A-PAID-NOTICE A failed payment attempt raised a \"payment attempt ... failed\" notice and no \"has paid\" notice at that moment", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const failed = msgs(buy, TEMPLATE.PAY_FAILED);
  expect(failed.length).toBeGreaterThan(0);
  for (const f of failed) {
    expect(f.notificationMessage).toMatch(/payment attempt of AED [\d,.]+ for invoice .+ to .+ failed\. Reason: .+/);
    const inv = invoiceOf(f.notificationMessage);
    const paidBefore = msgs(buy, TEMPLATE.PAID).filter((p) => invoiceOf(p.notificationMessage) === inv && p.createdDateTime < f.createdDateTime && Math.abs(Date.parse(p.createdDateTime) - Date.parse(f.createdDateTime)) < 60000);
    expect(paidBefore).toEqual([]);
  }
});
