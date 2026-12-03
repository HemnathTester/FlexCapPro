import { test, expect, openDashboard, openPayables, section, pick, chartDrawn, recordCalls, payRows, payShowing, payFilter, paySize, parseAmount, BIG } from './_support/dash';

// Page-level gap review 2026-10-22 (no manual case).
test("BD-PAY-17-EXPORT-TO-PDF-DOWNLOADS-A-FILE Export to PDF downloads a .pdf file with content", async ({ page }) => {
  await openPayables(page);
  const [download] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.getByRole('button', { name: 'Export to PDF' }).click()]);
  expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
  const path = await download.path();
  const buf = (await import('node:fs')).readFileSync(path!);
  expect(buf.subarray(0, 4).toString(), 'a real PDF').toBe('%PDF');
});
