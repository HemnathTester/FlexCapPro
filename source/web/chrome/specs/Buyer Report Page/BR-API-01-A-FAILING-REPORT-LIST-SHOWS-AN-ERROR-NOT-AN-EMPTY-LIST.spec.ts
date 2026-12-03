import { test, expect, openSaved } from './_support/report';

// Manual: extra (live-UI review). Failure simulated locally; nothing is written.
test("BR-API-01-A-FAILING-REPORT-LIST-SHOWS-AN-ERROR-NOT-AN-EMPTY-LIST When the report list cannot be loaded the page shows an error, not a quiet empty panel @known-defect", async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route(/\/auth\/report\/all-by-me\//, (r) => r.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'ERROR', message: 'Internal error', data: null }) }));
  await openSaved(page);
  expect(errors, 'no page error').toEqual([]);
  const text = ((await page.locator('body').innerText()) + ' ' + (await page.locator('.swal2-popup, .p-dialog, [role=alert], .p-toast-message').allInnerTexts()).join(' ')).replace(/\s+/g, ' ');
  expect(text, 'a clear error message is shown').toMatch(/unable|failed|error|try again|something went wrong/i);
});
