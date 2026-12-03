import { test, expect, openSaved, openReports, card, openPreview } from './_support/report';

// Manual: TC_SAVEDLIST_03. LIVE: the Credit Note column is sent with a null key (POST /auth/report/save keys [..., null, ...]), so its preview heading is "Null" and its cells are empty; some headings also differ from the Invoice Master (Paidamount / Pendingamount).
test("BR-LIST-03-REPORT-CARD-MATCHES-THE-SAVED-CONFIGURATION A report saved without the Email and Currency columns previews exactly the other 17 columns, each with a proper heading (no \"Null\") @known-defect", async ({ page, qa }) => {
  await openReports(page);
  await expect(page.locator('table th').first()).toBeVisible({ timeout: 25000 });
  const master = (await page.locator('table th').allInnerTexts()).map((h) => h.trim()).filter(Boolean);
  const [n] = await qa.make(1, { columnsOff: ['Email', 'Currency'] });
  await openSaved(page);
  const c = card(page, n);
  await openPreview(c);
  const heads = (await c.locator('th').allInnerTexts()).map((h) => h.trim()).filter(Boolean);
  expect(heads.length, `17 columns were kept of ${master.length}`).toBe(master.length - 2);
  expect(heads, 'Email was left out').not.toContain('Email');
  expect(heads, 'Currency was left out').not.toContain('Currency');
  expect(heads, 'no column is headed "Null"').not.toContain('Null');
});
