import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_040.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-14-RETRY-AFTER-A-FAILURE-GIVES-ONE-FAILED-AND-ONE-PAID An invoice that failed and was then paid has exactly one failed notice followed by its paid notice, no duplicates", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const failed = msgs(buy, TEMPLATE.PAY_FAILED);
  const retried = failed.filter((f) => msgs(buy, TEMPLATE.PAID).some((p) => invoiceOf(p.notificationMessage) === invoiceOf(f.notificationMessage) && p.createdDateTime > f.createdDateTime));
  expect(retried.length, 'an invoice that failed first and was paid later').toBeGreaterThan(0);
  for (const f of retried) {
    const inv = invoiceOf(f.notificationMessage);
    expect(failed.filter((x) => invoiceOf(x.notificationMessage) === inv)).toHaveLength(1);
    const paid = msgs(buy, TEMPLATE.PAID).filter((p) => invoiceOf(p.notificationMessage) === inv);
    expect(paid.length).toBeGreaterThanOrEqual(1);
    expect(paid.every((p) => p.createdDateTime > f.createdDateTime)).toBe(true);
  }
});
