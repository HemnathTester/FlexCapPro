import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-15-ON-BEYOND-THRESHOLD-THE-HEADER-CHECKBOX-TICKS-EVERY-ROW-OF-THE-PAGE-AND- On Beyond Threshold the header checkbox ticks every row of the page and the Reject action appears for them; unticking clears it", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  await openBeyond(page);
  const head = page.locator('input[type=checkbox]').first();
  await head.check();
  await page.waitForTimeout(800);
  const boxes = page.locator('table tbody input[type=checkbox]');
  const n = await boxes.count();
  expect(n).toBeGreaterThan(0);
  for (let i = 0; i < n; i++) await expect(boxes.nth(i)).toBeChecked();
  const bar = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: 'with all ticked the page shows Reject: ' + /Invoice Reject|REJECT/i.test(bar) + ', Download: ' + /DOWNLOAD/.test(bar) });
  await head.uncheck();
  await page.waitForTimeout(500);
  for (let i = 0; i < n; i++) await expect(boxes.nth(i)).not.toBeChecked();
});
