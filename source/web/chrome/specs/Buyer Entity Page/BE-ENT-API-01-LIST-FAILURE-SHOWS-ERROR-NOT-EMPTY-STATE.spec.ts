import { test, expect, mockBusinesses, cards } from './_support/entity';

// New (live-UI review 2026-10-14). When the entity list request fails (answered locally with HTTP 500) the page must say something went wrong; it must not
// claim the account has no entities. KNOWN DEFECT (UAT): the page shows the normal empty state "No Entities found" (see KI-BE-006).
test('BE-ENT-API-01-LIST-FAILURE-SHOWS-ERROR-NOT-EMPTY-STATE When the entity list cannot be loaded the page shows an error message, not "No Entities found" @known-defect', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  await mockBusinesses(page, 500);
  await page.goto('/entity');
  await page.waitForTimeout(4000);
  await expect(cards(page)).toHaveCount(0);
  const body = await page.locator('body').innerText();
  expect(pageErrors, 'no uncaught page error').toEqual([]);
  expect(body, 'no raw technical text').not.toMatch(/stack|exception|<html|undefined/i);
  expect(body, 'a failure must not look like an account with no entities').not.toContain('No Entities found');
  expect(`${body}\n${(await page.locator('.swal2-popup, .p-toast, .toast, [role=alert], .alert').allInnerTexts()).join(' ')}`, 'a clear error message is shown').toMatch(/unable|failed|error|try again|something went wrong/i);
});
