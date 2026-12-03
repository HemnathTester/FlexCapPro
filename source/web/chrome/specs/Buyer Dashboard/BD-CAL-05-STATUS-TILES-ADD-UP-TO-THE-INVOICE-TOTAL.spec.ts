import { test, expect, openPayables, payTile, payShowing } from './_support/dash';
// Manual: TC_CALC_TILE_COUNTS_01. LIVE: the four tiles add up to 1,180 while the grid has 1,201: partly settled invoices are in both "Partially Settled" and "Outstanding", and rejected, withdrawn and discount invoices have no tile (OQ-BD-6).
test("BD-CAL-05-STATUS-TILES-ADD-UP-TO-THE-INVOICE-TOTAL The four status tiles plus the invoices without a tile (rejected, withdrawn, discount), counting partly settled invoices once, equal the total of the grid", async ({ page }) => {
  const pay = await openPayables(page);
  const tiles = (await payTile(page, 'Invoices Settled')) + (await payTile(page, 'Partially Settled')) + (await payTile(page, 'Offline Settled')) + (await payTile(page, 'Outstanding Invoices'));
  const n = (...s: string[]) => pay.invoices.filter((i) => s.includes(i.invoiceStatus)).length;
  const partly = n('PARTIALLY_PAID', 'PARTIALLY_OFFLINE_PAID');
  const noTile = n('REJECTION', 'REJECTED', 'WITHDRAWN', 'DISCOUNT');
  expect(tiles - partly + noTile, 'tiles ' + tiles + ' - ' + partly + ' counted twice + ' + noTile + ' without a tile').toBe(pay.invoices.length);
  expect((await payShowing(page)).total).toBe(pay.invoices.length);
});
