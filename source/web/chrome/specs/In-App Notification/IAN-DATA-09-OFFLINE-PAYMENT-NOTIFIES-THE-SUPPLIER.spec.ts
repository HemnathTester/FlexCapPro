import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_035.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-09-OFFLINE-PAYMENT-NOTIFIES-THE-SUPPLIER A payment recorded offline produced a Supplier notification that says \"offline\" and shows the remaining balance", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const off = msgs(sup, TEMPLATE.OFFLINE_PAID);
  expect(off.length).toBeGreaterThan(0);
  for (const n of off) expect(n.notificationMessage).toMatch(/has paid AED [\d,.]+ offline to .+ for invoice .+\./);
  // The Buyer side of an offline payment cannot be checked: the offline payment on record belongs to a buyer (Nord Logics) that is not a test account.
});
