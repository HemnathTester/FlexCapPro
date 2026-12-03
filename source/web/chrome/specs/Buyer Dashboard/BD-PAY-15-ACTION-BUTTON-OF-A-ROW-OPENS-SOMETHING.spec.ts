import { test, expect, openDashboard, openPayables, section, pick, chartDrawn, recordCalls, payRows, payShowing, payFilter, paySize, parseAmount, BIG } from './_support/dash';

// Page-level gap review 2026-10-22 (no manual case).
test("BD-PAY-15-ACTION-BUTTON-OF-A-ROW-OPENS-SOMETHING The Action button at the end of a row opens the invoice (a new tab, a pop-up or a page) and nothing is changed", async ({ page }) => {
  await openPayables(page);
  const urlBefore = page.url();
  const popup = page.context().waitForEvent('page', { timeout: 8000 }).catch(() => null);
  const writes: string[] = [];
  page.on('request', (r) => { if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.method()) && /middleware/.test(r.url()) && !/invoice\/filter/.test(r.url())) writes.push(r.method() + ' ' + new URL(r.url()).pathname); });
  await page.locator('table tbody tr').first().locator('button').last().click();
  const p = await popup;
  await page.waitForTimeout(2500);
  const dialogs = await page.locator('[role=dialog], .modal.show, .swal2-popup, .dropdown-menu.show').count();
  test.info().annotations.push({ type: 'observed', description: 'popup=' + Boolean(p) + ' dialogs=' + dialogs + ' url=' + page.url() });
  expect(Boolean(p) || dialogs > 0 || page.url() !== urlBefore, 'the Action button does something').toBe(true);
  expect(writes, 'it changes nothing').toEqual([]);
});
