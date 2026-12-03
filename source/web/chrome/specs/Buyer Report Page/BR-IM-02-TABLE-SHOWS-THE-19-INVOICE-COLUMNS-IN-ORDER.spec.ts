import { test, expect, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-02-TABLE-SHOWS-THE-19-INVOICE-COLUMNS-IN-ORDER The invoice table has the 19 documented columns in the documented order", async ({ page }) => {
  await openInvoiceMaster(page);
  const heads = (await page.locator('table th').allInnerTexts()).map((h) => h.trim());
  expect(heads).toEqual(["Business Name","Email","Invoice Number","Invoice Date","Invoice Due Date","Invoice Generated Date","ThresholdDate","Paid Date","Aging(Days)","Invoice Amount","Settled Amount","Due Amount","Credit Note","Currency","Threshold Deviation Days","Agreed Deviation Days","Agreed Pay Days","Invoice Over Due(days)","Payment Status"]);
});
