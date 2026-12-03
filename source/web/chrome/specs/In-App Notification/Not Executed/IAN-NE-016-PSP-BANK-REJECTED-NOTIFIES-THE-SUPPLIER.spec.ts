import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_016. NOT EXECUTED - Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). No PSP notification exists in the account history either.
test("IAN-NE-016-PSP-BANK-REJECTED-NOTIFIES-THE-SUPPLIER Admin rejecting bank / PSP details raises a notification for the Supplier", async () => {
  test.fixme(true, "Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). No PSP notification exists in the account history either.");
});
