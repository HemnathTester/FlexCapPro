import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_014. NOT EXECUTED - Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).
test("IAN-NE-014-QUICK-STATUS-UNSUPPORTED-STATUS-IS-REJECTED The quick status endpoint rejects any status other than Rejected / Resubmission", async () => {
  test.fixme(true, "Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).");
});
