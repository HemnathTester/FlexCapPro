import { test, expect, BIG, tab, showingLabel, openDetail } from './_support/supplier';
// Manual: TC-FUNC-011. LIVE: clicking the supplier name does nothing; the icon is the way in (OQ-AS-2).
test("AS-DET-01-VIEW-DETAILS-OPENS-THE-SUPPLIER-DETAIL-PAGE The View Details icon opens the detail page of that supplier with the six invoice tiles", async ({ page }) => {
  await openDetail(page, BIG);
  await expect(tab(page, 'Invoices')).toBeVisible();
  await tab(page, 'Invoices').click();
  await expect(showingLabel(page)).toBeVisible({ timeout: 25000 });
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  for (const l of ['Invoices Count', 'Total Invoice Amount', 'Total Settled Amount', 'Withdrawn Count', 'Withdrawn Amount', 'Pending Amount']) expect(text, l).toContain(l);
});
