import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_017. NOT EXECUTED - Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). The Buyer/Supplier segregation is checked with the existing notifications by IAN-SEG-01 and IAN-SEG-02.
test("IAN-NE-017-PSP-REJECTED-NOT-VISIBLE-TO-THE-BUYER A PSP / Bank Details Rejected notification is not visible to the Buyer side", async () => {
  test.fixme(true, "Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). The Buyer/Supplier segregation is checked with the existing notifications by IAN-SEG-01 and IAN-SEG-02.");
});
