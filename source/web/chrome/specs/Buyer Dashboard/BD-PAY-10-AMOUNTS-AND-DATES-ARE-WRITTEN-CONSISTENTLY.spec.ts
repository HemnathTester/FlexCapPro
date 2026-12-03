import { test, expect, openPayables, paySize, payRows } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21).
test("BD-PAY-10-AMOUNTS-AND-DATES-ARE-WRITTEN-CONSISTENTLY Amounts have two decimals with thousands separators and dates are written DD-Mon-YYYY in every shown row", async ({ page }) => {
  await openPayables(page);
  await paySize(page).selectOption('50');
  await page.waitForTimeout(3000);
  for (const r of await payRows(page)) {
    for (const c of ['Invoice Amount']) expect(r[c], c + ' of ' + r['Invoice Number']).toMatch(/^\d{1,3}(,\d{3})*\.\d{2}$/);
    for (const c of ['Invoice Due Date', 'Invoice Date', 'Threshold Date']) expect(r[c], c + ' of ' + r['Invoice Number']).toMatch(/^\d{2}-[A-Z][a-z]{2}-\d{4}$/);
    expect(r['Currency']).toBe('AED');
  }
});
