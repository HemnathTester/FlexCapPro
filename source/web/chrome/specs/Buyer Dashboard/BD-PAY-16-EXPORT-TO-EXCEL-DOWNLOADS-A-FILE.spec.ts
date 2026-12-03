import { test, expect, openDashboard, openPayables, section, pick, chartDrawn, recordCalls, payRows, payShowing, payFilter, paySize, parseAmount, BIG } from './_support/dash';

// Page-level gap review 2026-10-22 (no manual case). The file is only downloaded; its rows are not read (no spreadsheet reader in the suite).
test("BD-PAY-16-EXPORT-TO-EXCEL-DOWNLOADS-A-FILE Export to Excel downloads an .xlsx file with content, also after a search is typed", async ({ page }) => {
  await openPayables(page);
  await payFilter(page).fill('Invoicee_0025');
  await page.waitForTimeout(2000);
  const [download] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.getByRole('button', { name: 'Export to Excel' }).click()]);
  expect(download.suggestedFilename()).toMatch(/\.xls/i);
  const path = await download.path();
  expect((await import('node:fs')).statSync(path!).size, 'the file has content').toBeGreaterThan(500);
});
