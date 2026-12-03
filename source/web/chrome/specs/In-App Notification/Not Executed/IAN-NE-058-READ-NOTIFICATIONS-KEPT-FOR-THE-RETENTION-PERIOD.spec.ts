import { plainTest as test } from '../_support/notif';

// Manual: TC_IAN_058. NOT EXECUTED - Blocked: the retention period is not specified by Dev (manual remark, OQ-IAN-3). Live finding: the oldest notification on record (4 Sep 2026) is still listed.
test("IAN-NE-058-READ-NOTIFICATIONS-KEPT-FOR-THE-RETENTION-PERIOD Read notifications stay visible for the configured retention period", async () => {
  test.fixme(true, "Blocked: the retention period is not specified by Dev (manual remark, OQ-IAN-3). Live finding: the oldest notification on record (4 Sep 2026) is still listed.");
});
