import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_044.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-15-SUPPLIER-ADDED-NOTIFIES-THE-BUYER-USER Adding a supplier raised a \"You added ... as a supplier, now mapped to ...\" notification for the user who added it", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const list = msgs(buy, TEMPLATE.ADD_CLIENT);
  expect(list.length).toBeGreaterThan(0);
  for (const n of list) {
    expect(n.audienceCode).toBe('ACTOR_RECIPIENT');
    expect(n.notificationMessage).toMatch(/^You added .+ as a supplier, now mapped to MILTON BUYERS\.$/);
  }
});
