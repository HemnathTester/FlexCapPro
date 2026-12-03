import { test, expect, openUpload } from '../_support/dash';
// Manual: TC_PAY_UPLOAD_04.
test("BD-UPL-04-INVALID-INVOICE-NUMBERS-GIVE-A-FAILED-RECORDS-FILE Invalid invoice numbers are returned in a downloadable Failed Records file with a reason", async ({ page }) => {
  test.fixme(true, "NOT EXECUTED: the file is processed by the server (valid rows would be paid for real); owner decision 2026-10-21: no real uploads.");
  await openUpload(page);
});
