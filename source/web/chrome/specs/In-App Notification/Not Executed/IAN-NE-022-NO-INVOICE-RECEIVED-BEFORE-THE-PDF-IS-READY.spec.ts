import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_022. NOT EXECUTED - Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval. The window is a few seconds and needs a live raise; the notification wording is checked by IAN-DATA-02.
test("IAN-NE-022-NO-INVOICE-RECEIVED-BEFORE-THE-PDF-IS-READY The Buyer gets no \"Invoice Received\" notification before the invoice PDF is generated", async () => {
  test.fixme(true, "Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval. The window is a few seconds and needs a live raise; the notification wording is checked by IAN-DATA-02.");
});
