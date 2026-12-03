import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_002. LIVE: there is no tile called "Invoices"; the tiles are Invoices Settled, Partially Settled, Offline Settled, Outstanding, Overdue, Amount Received and Pending Amount. The default view is the "all invoices" view.
test("BP-S1-TILE-01-DEFAULT-VIEW-LISTS-EVERY-INVOICE-OF-THE-ENTITY Before any tile is chosen the grid lists every invoice of the entity and \"Showing x to y of z\" equals the number of invoices the service returned", async ({ page }) => {
  const pay = await openPayables(page);
  expect((await payShowing(page)).total).toBe(pay.invoices.length);
  expect(pay.invoices.length).toBeGreaterThan(0);
});
