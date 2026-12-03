import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_041.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-DATA-19-DOCUMENT-REMINDER-NAMES-THE-DOCUMENT-AND-BUSINESS The document reminder names the document and the business it is about", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const docs = sup.all.filter((n) => n.notificationTemplateId === TEMPLATE.DOC_SIGN);
  expect(docs.length).toBeGreaterThan(10);
  for (const n of sup.all.filter((n) => n.notificationTemplateId === TEMPLATE.DOC_SIGN)) {
    expect(n.audienceCode).toBe('RECIPIENT');
    expect(n.notificationMessage).toMatch(/^Document .+\.\w+ for .+ is pending signature for \d+ day\(s\)\.$/);
  }
});
