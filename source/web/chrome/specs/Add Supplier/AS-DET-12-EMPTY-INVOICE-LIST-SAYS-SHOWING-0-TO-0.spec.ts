import { test, expect, SHARED, tab, showingLabel, openDetail } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21). VERIFIED 2026-10-21: the label reads "Showing 1 to 0 of 0".
test("AS-DET-12-EMPTY-INVOICE-LIST-SAYS-SHOWING-0-TO-0 With no invoices the paging label reads \"Showing 0 to 0 of 0\" @known-defect", async ({ page }) => {
  await openDetail(page, SHARED);
  await tab(page, 'Invoices').click();
  await expect(page.getByText('No Invoices Found')).toBeVisible({ timeout: 25000 });
  expect((await showingLabel(page).innerText()).replace(/\s+/g, ' ').trim()).toBe('Showing 0 to 0 of 0');
});
