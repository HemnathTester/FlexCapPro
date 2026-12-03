import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_026. NOT EXECUTED - Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval. Needs the Supplier Invoices page and a paid invoice; the Supplier Invoices module is not built yet.
test("IAN-NE-026-PAID-INVOICE-CANNOT-BE-WITHDRAWN An already paid invoice cannot be withdrawn and no withdrawal notification is raised", async () => {
  test.fixme(true, "Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval. Needs the Supplier Invoices page and a paid invoice; the Supplier Invoices module is not built yet.");
});
