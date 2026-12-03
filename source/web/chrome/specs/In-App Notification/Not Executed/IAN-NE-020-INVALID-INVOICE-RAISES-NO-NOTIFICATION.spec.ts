import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_020. NOT EXECUTED - Not automated: the create-invoice form belongs to the Supplier Invoices module (not built yet), and a script that submits it must guard against a real invoice being raised (invoices cannot be deleted). A direct visit to the form after a page refresh also sent the session back to Sign In.
test("IAN-NE-020-INVALID-INVOICE-RAISES-NO-NOTIFICATION An invoice that fails validation raises no notification", async () => {
  test.fixme(true, "Not automated: the create-invoice form belongs to the Supplier Invoices module (not built yet), and a script that submits it must guard against a real invoice being raised (invoices cannot be deleted). A direct visit to the form after a page refresh also sent the session back to Sign In.");
});
