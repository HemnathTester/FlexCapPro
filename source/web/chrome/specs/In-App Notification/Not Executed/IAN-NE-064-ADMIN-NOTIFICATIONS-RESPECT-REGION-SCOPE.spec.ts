import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_064. NOT EXECUTED - Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Whether "all active administrators" is platform wide or region scoped is not confirmed by Dev (OQ-IAN-4).
test("IAN-NE-064-ADMIN-NOTIFICATIONS-RESPECT-REGION-SCOPE Administrator notifications respect entity / region scoping", async () => {
  test.fixme(true, "Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Whether \"all active administrators\" is platform wide or region scoped is not confirmed by Dev (OQ-IAN-4).");
});
