import { plainTest as test, expect, listFor, msgs, invoiceOf, TEMPLATE } from './_support/notif';

// Manual: TC_IAN_019, TC_IAN_021, TC_IAN_037 (regression journey). READ ONLY on the history of the real invoices.
test('IAN-E2E-04-INVOICE-LIFECYCLE-NOTIFICATIONS-COME-IN-ORDER For every paid invoice the Buyer was told about it being raised BEFORE being told it was paid, and the Supplier likewise', async ({ browser }) => {
  const buy = await listFor(browser, 'buyer');
  const sup = await listFor(browser, 'supplier');
  for (const [name, l] of [['buyer', buy], ['supplier', sup]] as const) {
    const raised = new Map(msgs(l, TEMPLATE.INVOICE_RAISED).map((n) => [invoiceOf(n.notificationMessage), n.createdDateTime]));
    const paid = msgs(l, TEMPLATE.PAID).filter((n) => raised.has(invoiceOf(n.notificationMessage)));
    expect(paid.length, name + ' has invoices with both notifications').toBeGreaterThan(20);
    const wrong = paid.filter((p) => p.createdDateTime < raised.get(invoiceOf(p.notificationMessage))!);
    expect(wrong.map((n) => n.notificationMessage), name + ': paid before raised').toEqual([]);
  }
});
