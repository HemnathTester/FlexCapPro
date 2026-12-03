import { test, expect, openEntity, cardHeader, mutateBusinesses } from './_support/entity';

// New (UI gap review 2026-10-14). The list answer is changed locally (names only); nothing is written.
test("SE-ENT-MOCK-01-SCRIPT-IN-ENTITY-NAME-INERT A business name that contains HTML or a script is shown as plain text on the entity card and runs nothing", async ({ page }) => {
  const dialogs: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  const pageErrors: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  await mutateBusinesses(page, (rows) => rows.map((r, i) => (i === 0 ? { ...r, businessLegalName: '<img src=x onerror=alert(1)>', businessParentName: '<script>alert(2)</script>' } : r)));
  await openEntity(page);
  await page.waitForTimeout(1000);
  expect(await page.locator('img[src="x"]').count(), 'no injected image').toBe(0);
  expect(await page.locator('script', { hasText: 'alert(2)' }).count(), 'no injected script').toBe(0);
  expect(dialogs, 'no script may run').toEqual([]);
  expect(pageErrors, 'no page error').toEqual([]);
  expect((await cardHeader(page, 0).innerText()).trim(), 'the card still has a title').not.toBe('');
});
