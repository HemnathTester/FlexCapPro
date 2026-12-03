import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_049. NOT EXECUTED - Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Tickets raised by the test accounts exist (Help modules) but no ticket-status notification is on record.
test("IAN-NE-049-TICKET-STATUS-CHANGE-NOTIFIES-THE-RAISER Admin changing a support ticket status notifies the Buyer/Supplier who raised it", async () => {
  test.fixme(true, "Blocked: needs a Back Office / admin login, which is not in .env (only the Buyer and Supplier test accounts exist). Tickets raised by the test accounts exist (Help modules) but no ticket-status notification is on record.");
});
