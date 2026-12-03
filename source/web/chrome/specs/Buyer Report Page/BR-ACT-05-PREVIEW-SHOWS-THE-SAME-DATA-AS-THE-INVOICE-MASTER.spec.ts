import { test, expect, openSaved, openReports, card, openPreview } from './_support/report';

// Manual: TC_ACTION_05.
test("BR-ACT-05-PREVIEW-SHOWS-THE-SAME-DATA-AS-THE-INVOICE-MASTER The first invoices in the preview are the same as the first rows of the Invoice Master the report was saved from", async ({ page, qa }) => {
  await openReports(page);
  await expect(page.locator('table tbody tr td').first()).toBeVisible({ timeout: 25000 });
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, '');
  const mHeads = (await page.locator('table th').allInnerTexts()).map(norm);
  const mRows = (await page.locator('table tbody tr').filter({ has: page.locator('td') }).evaluateAll((rows) => rows.slice(0, 5).map((r) => [...r.querySelectorAll('td')].map((c) => (c.textContent ?? '').trim())))) as string[][];
  const [n] = await qa.make(1);
  await openSaved(page);
  const c = card(page, n);
  await openPreview(c);
  const pHeads = (await c.locator('th').allInnerTexts()).map(norm);
  const pRows = (await c.locator('tbody tr').filter({ has: page.locator('td') }).evaluateAll((rows) => rows.slice(0, 5).map((r) => [...r.querySelectorAll('td')].map((x) => (x.textContent ?? '').trim())))) as string[][];
  for (const col of ['invoicenumber', 'businessname']) {
    expect(pRows.map((r) => r[pHeads.indexOf(col)]), `${col} of the first rows`).toEqual(mRows.map((r) => r[mHeads.indexOf(col)]));
  }
});
