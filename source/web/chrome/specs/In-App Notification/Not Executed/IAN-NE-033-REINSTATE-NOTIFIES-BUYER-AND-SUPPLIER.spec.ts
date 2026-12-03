import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_033. NOT EXECUTED - Blocked: no "reinstated" notification exists in either account's history and the Reinstate action is a Back Office / invoice action not available to the test accounts. Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval.
test("IAN-NE-033-REINSTATE-NOTIFIES-BUYER-AND-SUPPLIER Reinstating a withdrawn / rejected invoice notifies the Buyer and the Supplier", async () => {
  test.fixme(true, "Blocked: no \"reinstated\" notification exists in either account's history and the Reinstate action is a Back Office / invoice action not available to the test accounts. Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval.");
});
