import { test, expect, openPayables } from '../_support/dash';
// Manual: TC_PAY_EXPORT_01.
test("BD-PAY-09-EXPORT-RESPECTS-THE-ACTIVE-FILTER Exporting the grid gives only the filtered and searched records", async ({ page }) => {
  test.fixme(true, "NOT EXECUTED: the Payables page has no export control (the manual case says \"if export is available\"; verified 2026-10-21).");
  await openPayables(page);
  await expect(page.getByRole('button', { name: /export|download/i }).first()).toBeVisible();
});
