import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_010. NOT EXECUTED - Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).
test("IAN-NE-010-NON-BACK-OFFICE-CANNOT-PLACE-KYC-ON-HOLD A non-Back-Office role cannot place a KYC on hold and no notification is raised", async () => {
  test.fixme(true, "Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).");
});
