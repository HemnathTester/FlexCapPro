import { test, expect, openPayables } from '../_support/dash';
// Manual: TC_PAY_CTXFILTER_01.
test("BD-PAY-04-CONTEXT-FILTER-CHANGES-THE-DEFAULT-GRID The context filter (\"Invoices Generated in last 7 days\" / \"Upcoming Payments\") changes the grid and the tiles", async ({ page }) => {
  test.fixme(true, "NOT EXECUTED: the Payables page has no context filter dropdown: only a filter box, a page-size box and the 7 tiles (verified 2026-10-21; OQ-BD-5).");
  await openPayables(page);
  await expect(page.getByText(/Filter Based on/i)).toBeVisible();
});
