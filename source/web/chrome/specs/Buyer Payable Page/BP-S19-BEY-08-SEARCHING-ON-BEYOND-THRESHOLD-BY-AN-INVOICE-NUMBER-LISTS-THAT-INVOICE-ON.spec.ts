import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-08-SEARCHING-ON-BEYOND-THRESHOLD-BY-AN-INVOICE-NUMBER-LISTS-THAT-INVOICE-ON Searching on Beyond Threshold by an invoice number lists that invoice only, and a text that matches nothing shows \"No data available\"", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  const b = await openBeyond(page);
  const n = (b.invoices as any[])[0].invoiceNumber;
  await payFilter(page).fill(n);
  await page.waitForTimeout(2000);
  const rows = await payRows(page);
  expect(rows.length).toBeGreaterThan(0);
  for (const r of rows) expect(r['Invoice Number'].toLowerCase()).toContain(n.toLowerCase());
  await payFilter(page).fill('ZZZ-NO-SUCH-INVOICE-9');
  await page.waitForTimeout(2000);
  expect(await page.locator('body').innerText()).toContain('No data available');
  expect((await payShowing(page)).total).toBe(0);
  await payFilter(page).fill('');
  await page.waitForTimeout(2000);
  expect((await payShowing(page)).total).toBe(b.invoices.length);
});
