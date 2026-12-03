import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_032. NOT EXECUTED - Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval. Also needs the reinstate action, which has no notification template on record.
test("IAN-NE-032-STALE-REJECTION-DOES-NOT-REFIRE-FINAL-NOTICE A stale rejection request does not fire a second Final Rejection notification after reinstatement", async () => {
  test.fixme(true, "Blocked: needs a real UAT action (raise / pay / withdraw) that cannot be undone; not done without the owner's approval. Also needs the reinstate action, which has no notification template on record.");
});
