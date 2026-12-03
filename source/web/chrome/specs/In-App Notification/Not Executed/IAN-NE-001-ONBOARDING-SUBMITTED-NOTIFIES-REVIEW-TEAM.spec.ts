import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_001. NOT EXECUTED - Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). The recipient (Back Office) is also not visible to the Buyer/Supplier test accounts. Recipient not specified by Dev (manual remark).
test("IAN-NE-001-ONBOARDING-SUBMITTED-NOTIFIES-REVIEW-TEAM Completing onboarding raises a notification for the Back Office / KYC review team", async () => {
  test.fixme(true, "Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). The recipient (Back Office) is also not visible to the Buyer/Supplier test accounts. Recipient not specified by Dev (manual remark).");
});
