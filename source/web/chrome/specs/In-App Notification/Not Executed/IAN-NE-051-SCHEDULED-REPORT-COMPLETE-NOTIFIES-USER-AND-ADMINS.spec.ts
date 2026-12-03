import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_051. NOT EXECUTED - Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Manual remark: unclear whether this raises an in-app notification at all (OQ-IAN-2).
test("IAN-NE-051-SCHEDULED-REPORT-COMPLETE-NOTIFIES-USER-AND-ADMINS A completed scheduled report run notifies the registered user and all active admins", async () => {
  test.fixme(true, "Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Manual remark: unclear whether this raises an in-app notification at all (OQ-IAN-2).");
});
