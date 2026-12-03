import { test, expect, PAYMENT_STATUS, showing, pickStatus, columnValues, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-08-TWO-STATUSES-CAN-BE-CHOSEN-TOGETHER The status filter takes several statuses and lists invoices of any of them", async ({ page }) => {
  await openInvoiceMaster(page);
  await pickStatus(page, 'PAID OFFLINE');
  const one = (await showing(page)).total;
  await pickStatus(page, 'REJECTED');
  const two = (await showing(page)).total;
  expect(two, 'adding a status adds invoices').toBeGreaterThan(one);
  for (const v of await columnValues(page, PAYMENT_STATUS)) expect(['PAID OFFLINE', 'REJECTED']).toContain(v);
});
