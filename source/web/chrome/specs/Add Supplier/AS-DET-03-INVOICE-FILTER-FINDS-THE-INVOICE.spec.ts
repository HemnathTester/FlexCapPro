import { test, expect, BIG, filterBox, openInvoices } from './_support/supplier';
// Manual: TC-FUNC-013.
test("AS-DET-03-INVOICE-FILTER-FINDS-THE-INVOICE Typing an invoice number in the filter box leaves only that invoice, and clearing it brings the page back", async ({ page }) => {
  await openInvoices(page, BIG);
  const first = (await page.locator('table tbody tr').first().locator('td').first().innerText()).trim();
  await filterBox(page).fill(first);
  await page.waitForTimeout(2200);
  const rows = (await page.locator('table tbody tr td:first-child').allInnerTexts()).map((r) => r.trim());
  expect(rows).toEqual([first]);
  await filterBox(page).fill('');
  await page.waitForTimeout(2000);
  expect(await page.locator('table tbody tr').count()).toBe(10);
});
