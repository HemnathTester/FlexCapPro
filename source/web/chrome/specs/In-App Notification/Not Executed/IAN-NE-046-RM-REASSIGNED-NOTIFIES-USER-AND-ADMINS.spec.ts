import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_046. NOT EXECUTED - Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). No RM notification exists in the account history either.
test("IAN-NE-046-RM-REASSIGNED-NOTIFIES-USER-AND-ADMINS Reassigning the Relationship Manager notifies the registered user and all active admins", async () => {
  test.fixme(true, "Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). No RM notification exists in the account history either.");
});
