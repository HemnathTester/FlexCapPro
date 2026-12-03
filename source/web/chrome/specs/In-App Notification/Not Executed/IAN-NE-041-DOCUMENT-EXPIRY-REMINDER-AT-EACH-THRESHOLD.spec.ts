import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_041. NOT EXECUTED - Blocked: needs documents that reach each threshold on a chosen date (time travel / Back Office). Live finding: the only document reminder on record is "pending signature for N day(s)" raised EVERY day, not at those thresholds - see IAN-DATA-18 and OQ-IAN-1.
test("IAN-NE-041-DOCUMENT-EXPIRY-REMINDER-AT-EACH-THRESHOLD A document expiry reminder is raised at 3 / 7 / 10 / 15 / 20 / 30 days", async () => {
  test.fixme(true, "Blocked: needs documents that reach each threshold on a chosen date (time travel / Back Office). Live finding: the only document reminder on record is \"pending signature for N day(s)\" raised EVERY day, not at those thresholds - see IAN-DATA-18 and OQ-IAN-1.");
});
