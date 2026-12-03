import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_006. NOT EXECUTED - Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). The isolation rule itself is checked with the existing notifications by IAN-SEG-03, IAN-SEG-04 and IAN-SEG-05.
test("IAN-NE-006-KYC-REJECTED-NOT-VISIBLE-TO-OTHER-ACCOUNTS A KYC Rejected notification is not visible to an unrelated Buyer/Supplier", async () => {
  test.fixme(true, "Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). The isolation rule itself is checked with the existing notifications by IAN-SEG-03, IAN-SEG-04 and IAN-SEG-05.");
});
