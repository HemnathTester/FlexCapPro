import { test, expect, PAYMENT_STATUS, showing, pickStatus, columnValues, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-07-STATUS-FILTER-SHOWS-ONLY-THE-CHOSEN-STATUS Choosing the status PAID OFFLINE lists only invoices with that Payment Status", async ({ page }) => {
  await openInvoiceMaster(page);
  const all = (await showing(page)).total;
  await pickStatus(page, 'PAID OFFLINE');
  const s = await showing(page);
  expect(s.total, 'fewer invoices than the full list').toBeLessThan(all);
  const statuses = await columnValues(page, PAYMENT_STATUS);
  expect(statuses.length).toBeGreaterThan(0);
  for (const v of statuses) expect(v).toBe('PAID OFFLINE');
});
