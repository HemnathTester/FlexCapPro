import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_004. NOT EXECUTED - Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).
test("IAN-NE-004-KYC-SAVE-WITHOUT-STATUS-CHANGE-RAISES-NOTHING Saving an approved KYC without a status change raises no duplicate notification", async () => {
  test.fixme(true, "Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist).");
});
