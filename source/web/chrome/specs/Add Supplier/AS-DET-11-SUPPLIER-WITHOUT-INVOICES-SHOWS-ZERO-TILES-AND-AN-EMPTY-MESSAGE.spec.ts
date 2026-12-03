import { test, expect, SHARED, tab, openDetail } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-DET-11-SUPPLIER-WITHOUT-INVOICES-SHOWS-ZERO-TILES-AND-AN-EMPTY-MESSAGE A supplier with no invoices shows all six invoice tiles as 0 and \"No Invoices Found\"", async ({ page }) => {
  await openDetail(page, SHARED);
  await tab(page, 'Invoices').click();
  await expect(page.getByText('No Invoices Found')).toBeVisible({ timeout: 25000 });
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  for (const l of ['Invoices Count', 'Total Invoice Amount', 'Total Settled Amount', 'Withdrawn Count', 'Withdrawn Amount', 'Pending Amount']) expect(text, l).toMatch(new RegExp(l + '\\s*0(?!\\d)'));
});
