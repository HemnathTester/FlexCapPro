import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_034. NOT EXECUTED - Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval.
test("IAN-NE-034-REINSTATE-ON-AN-ACTIVE-INVOICE-IS-BLOCKED Reinstate is unavailable for an invoice that was never withdrawn or rejected", async () => {
  test.fixme(true, "Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval.");
});
