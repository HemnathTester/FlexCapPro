import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_044.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-17-SUPPLIER-SIDE-OF-AN-ADDED-SUPPLIER-IS-NOT-VISIBLE-TO-THE-BUYER The Supplier-side confirmation for a new buyer-supplier mapping is not shown to the Buyer user", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  for (const n of buy.data.notifications) expect(n.audienceCode).not.toBe('SUPPLIER_RECIPIENT');
});
