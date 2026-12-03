import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_044. KNOWN DEFECT KI-IAN-006 (Know Issues): the script asserts the correct behaviour and fails until it is fixed.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-16-SUPPLIER-ADDED-NOTIFICATION-NAMES-THE-SUPPLIER The \"supplier added\" notification names the supplier (never \"N/A\") @known-defect KI-IAN-006", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const bad = msgs(buy, TEMPLATE.ADD_CLIENT).filter((n) => /You added (N\/A|null|undefined|-)? ?as a supplier/i.test(n.notificationMessage) || /You added N\/A/.test(n.notificationMessage));
  expect(bad.map((n) => n.notificationMessage), 'notifications without the supplier name').toEqual([]);
});
