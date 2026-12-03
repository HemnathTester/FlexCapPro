import { test, expect, openPayables, payRows, payFilter, BULK_PREFIX, PDF_PAY_INVOICE } from './_support/payable';

// Manual: extra (column "Invoice Settled Date"). Live 2026-10-23: only 5 of 1076 PAID invoices have a settled date; every invoice paid in the app (card via the PDF button, pay link, bulk file) shows "-". Read only.
test("BP-S13-AFTERPAY-02-SETTLED-DATE-IS-FILLED-FOR-INVOICES-PAID-IN-THE-APP @known-defect The Invoice Settled Date of an invoice paid in the app (card or bulk file) shows the payment date instead of \"-\"", async ({ page }) => {
  const numbers = [PDF_PAY_INVOICE, BULK_PREFIX ? BULK_PREFIX + 'A' : ''].filter(Boolean);
  test.skip(!numbers.length, 'BP_PDF_PAY_INVOICE / BP_BULK_PREFIX is not set');
  test.setTimeout(3 * 60 * 1000);
  for (const number of numbers) {
    await openPayables(page);
    await payFilter(page).fill(number);
    await expect(page.locator('table tbody tr', { hasText: number }).first()).toBeVisible({ timeout: 20000 });
    const row = (await payRows(page)).find((r) => r['Invoice Number'] === number)!;
    test.skip(row['Payment Status'] !== 'PAID', 'the invoice is not PAID');
    expect(row['Invoice Settled Date'], number + ' is PAID').toMatch(/\d{2}[- /][A-Za-z0-9]{2,3}[- /]\d{4}/);
  }
});
