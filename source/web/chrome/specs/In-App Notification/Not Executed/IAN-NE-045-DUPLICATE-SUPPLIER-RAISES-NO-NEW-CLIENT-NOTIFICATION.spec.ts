import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_045. NOT EXECUTED - Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval. Adding a supplier cannot be deleted afterwards (Add Supplier module).
test("IAN-NE-045-DUPLICATE-SUPPLIER-RAISES-NO-NEW-CLIENT-NOTIFICATION Adding a supplier that is already mapped raises no \"supplier added\" notification", async () => {
  test.fixme(true, "Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval. Adding a supplier cannot be deleted afterwards (Add Supplier module).");
});
