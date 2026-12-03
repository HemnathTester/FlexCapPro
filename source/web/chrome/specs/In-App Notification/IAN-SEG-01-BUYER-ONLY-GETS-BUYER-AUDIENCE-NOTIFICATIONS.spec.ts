import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_060, TC_IAN_017.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-SEG-01-BUYER-ONLY-GETS-BUYER-AUDIENCE-NOTIFICATIONS The Buyer notification centre only holds notifications meant for a Buyer, never Supplier-only ones", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const ok = new Set(['BUYER_RECIPIENT', 'RECIPIENT', 'ACTOR_RECIPIENT']);
  const bad = buy.data.notifications.filter((n) => !ok.has(n.audienceCode));
  expect(bad.map((n) => n.audienceCode + ': ' + n.notificationMessage)).toEqual([]);
  expect(buy.data.notifications.filter((n) => /has requested to reject invoice|has sent invoice/.test(n.notificationMessage))).toEqual([]);
});
