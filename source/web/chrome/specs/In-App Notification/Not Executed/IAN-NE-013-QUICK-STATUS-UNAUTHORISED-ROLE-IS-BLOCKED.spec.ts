import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_013. NOT EXECUTED - Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). The endpoint is not part of the Buyer/Supplier front end, so its path is unknown.
test("IAN-NE-013-QUICK-STATUS-UNAUTHORISED-ROLE-IS-BLOCKED An unauthorised role cannot use the quick status endpoint", async () => {
  test.fixme(true, "Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). The endpoint is not part of the Buyer/Supplier front end, so its path is unknown.");
});
