import { test, expect, BIG, showing, openInvoices } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-DET-07-INVOICES-COUNT-TILE-MATCHES-THE-GRID-TOTAL The Invoices Count tile equals the total in \"Showing x to y of N\"", async ({ page }) => {
  await openInvoices(page, BIG);
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  const tile = Number(text.match(/Invoices Count\s*(\d+)/)?.[1]);
  expect((await showing(page)).total).toBe(tile);
});
