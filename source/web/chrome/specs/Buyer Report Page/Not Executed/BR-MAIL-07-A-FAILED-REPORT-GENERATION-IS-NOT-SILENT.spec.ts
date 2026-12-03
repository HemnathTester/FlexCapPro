import { test } from '../_support/report';

// Manual: TC_EMAIL_07.
// NOT EXECUTED: A failure of the report generator at the scheduled time cannot be provoked from the screen or answered locally (it happens on the server). Needs a back-office / log check.
test("BR-MAIL-07-A-FAILED-REPORT-GENERATION-IS-NOT-SILENT When the report cannot be generated the system retries, logs or tells the user", async () => {
  test.fixme(true, "A failure of the report generator at the scheduled time cannot be provoked from the screen or answered locally (it happens on the server). Needs a back-office / log check.");
});
