import { test, expect, openUpload } from '../_support/dash';
// Manual: TC_PAY_UPLOAD_03.
test("BD-UPL-03-FULLY-VALID-PAYMENT-FILE-PROCESSES-ALL-ROWS A fully valid payment file processes every row and updates the invoices", async ({ page }) => {
  test.fixme(true, "NOT EXECUTED: a valid file changes real invoice payments and cannot be undone (owner decision 2026-10-21: no real uploads).");
  await openUpload(page);
});
