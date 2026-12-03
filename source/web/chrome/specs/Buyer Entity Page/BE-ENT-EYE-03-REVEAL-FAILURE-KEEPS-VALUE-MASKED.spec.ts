import { test, expect, openEntity, expandCard, sensitiveValues } from './_support/entity';

// New (live-UI review 2026-10-14). If the reveal request fails (answered locally with HTTP 500) the value must stay masked, the user must see a message
// and the page must keep working. LIVE: the page shows "Unable to show" next to the value.
test('BE-ENT-EYE-03-REVEAL-FAILURE-KEEPS-VALUE-MASKED When revealing a value fails the value stays masked, a message is shown and the page keeps working', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  await openEntity(page);
  await expandCard(page, 0);
  await page.route(/\/auth\/secure\/reveal/, (route) => route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'ERROR', message: 'Internal error', data: null }) }));
  const value = sensitiveValues(page, 0).first();
  const masked = (await value.locator('span').first().innerText()).trim();
  await value.locator('i').click();
  await page.waitForTimeout(1500);
  const shown = (await value.innerText()).trim();
  expect(shown, 'still masked').toContain(masked);
  expect(shown, 'no full value').not.toMatch(/PRO\d+/);
  expect(shown, 'the user is told it failed').toMatch(/unable|failed|error|try again/i);
  expect(pageErrors, 'no uncaught page error').toEqual([]);
  await expect(page).toHaveURL(/\/entity$/);
});
