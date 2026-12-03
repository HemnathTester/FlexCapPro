import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_060.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-SEG-02-SUPPLIER-ONLY-GETS-SUPPLIER-AUDIENCE-NOTIFICATIONS The Supplier notification centre only holds notifications meant for a Supplier, never Buyer-only ones", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const ok = new Set(['SUPPLIER_RECIPIENT', 'RECIPIENT']);
  const bad = sup.data.notifications.filter((n) => !ok.has(n.audienceCode));
  expect(bad.map((n) => n.audienceCode + ': ' + n.notificationMessage)).toEqual([]);
  expect(sup.data.notifications.filter((n) => /has raised invoice|^Your |^You added|payment attempt/.test(n.notificationMessage))).toEqual([]);
});
