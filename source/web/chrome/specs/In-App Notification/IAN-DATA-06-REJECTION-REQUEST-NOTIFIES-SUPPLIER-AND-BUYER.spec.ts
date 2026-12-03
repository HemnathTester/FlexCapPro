import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_027.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-06-REJECTION-REQUEST-NOTIFIES-SUPPLIER-AND-BUYER A rejection request notifies the Supplier (review and respond) and the Buyer (request submitted), with the same reason", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const supR = msgs(sup, TEMPLATE.REJECT_REQUEST);
  const buyR = msgs(buy, TEMPLATE.REJECT_REQUEST);
  expect(supR.length).toBeGreaterThan(5);
  const key = (m: string) => invoiceOf(m) + '|' + (m.match(/Reason: (.*?)(?:\. Please review|\.?$)/)?.[1] ?? '').trim();
  const buyKeys = new Set(buyR.map((n) => key(n.notificationMessage)));
  for (const n of supR) {
    expect(n.notificationMessage).toMatch(/has requested to reject invoice .+ for AED .+\. Reason: .+ Please review and respond\./);
    expect(buyKeys.has(key(n.notificationMessage)), 'Buyer notification for ' + key(n.notificationMessage)).toBe(true);
  }
  for (const n of buyR) expect(n.notificationMessage).toMatch(/Your rejection request for invoice .+ has been submitted and is pending their review\./);
});
