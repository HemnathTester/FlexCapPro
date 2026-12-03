import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_015. NOT EXECUTED - Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). No PSP notification exists in the account history either.
test("IAN-NE-015-PSP-BANK-APPROVED-NOTIFIES-THE-SUPPLIER Admin approving bank / PSP details raises a notification for the Supplier", async () => {
  test.fixme(true, "Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). No PSP notification exists in the account history either.");
});
