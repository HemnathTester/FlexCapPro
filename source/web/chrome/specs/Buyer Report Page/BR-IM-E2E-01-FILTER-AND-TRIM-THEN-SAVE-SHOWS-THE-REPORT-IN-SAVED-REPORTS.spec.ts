import { test, expect, openSaved, removeReport, uniqueName, card, openPreview, removeColumns, pickStatus, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17).
test("BR-IM-E2E-01-FILTER-AND-TRIM-THEN-SAVE-SHOWS-THE-REPORT-IN-SAVED-REPORTS Filter by status, take a column out, save the report, then find it in Saved Reports with that column missing", async ({ page }) => {
  const n = uniqueName('IM');
  try {
    await openInvoiceMaster(page);
    await pickStatus(page, 'PAID OFFLINE');
    await removeColumns(page, ['Email']);
    await page.getByRole('button', { name: 'Save Report' }).first().click();
    const dlg = page.locator('.p-dialog').filter({ hasText: 'Save Report' }).last();
    await dlg.getByPlaceholder('Enter Report Name').fill(n);
    await dlg.getByRole('button', { name: 'Save Report' }).click();
    await expect(dlg).toHaveCount(0, { timeout: 15000 });
    await openSaved(page);
    const c = card(page, n);
    await expect(c).toBeVisible();
    await openPreview(c);
    const heads = (await c.locator('th').allInnerTexts()).map((h) => h.trim());
    expect(heads, 'the removed column is not in the saved report').not.toContain('Email');
    expect(heads, 'other columns are kept').toContain('Invoicenumber');
    const st = await c.locator('tbody tr').evaluateAll((trs, col) => trs.map((t) => (t.querySelectorAll('td')[col] as HTMLElement | undefined)?.innerText.trim() ?? ''), heads.findIndex((h) => /payments*status/i.test(h)));
    test.info().annotations.push({ type: 'observed', description: 'statuses in the saved preview: ' + [...new Set(st)].join(', ') });
  } finally {
    await removeReport(page, n).catch(() => undefined);
  }
});
