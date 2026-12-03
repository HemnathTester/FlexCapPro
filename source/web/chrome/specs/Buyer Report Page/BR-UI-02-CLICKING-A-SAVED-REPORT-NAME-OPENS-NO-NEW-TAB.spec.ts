import { test, expect, openSaved, card, openPreview } from './_support/report';

// Manual: extra (live-UI review 2026-10-17). VERIFIED 2026-10-17: there is no new tab anywhere on the Saved Reports screen; the report opens in place with the arrow. The manual note about a new tab does not match the live screen.
test("BR-UI-02-CLICKING-A-SAVED-REPORT-NAME-OPENS-NO-NEW-TAB Clicking the name of a saved report does not open a new tab or leave the page; the report is opened with the arrow", async ({ page, qa, browser, context }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const before = page.url();
  const opened = context.waitForEvent('page', { timeout: 4000 }).then(() => true).catch(() => false);
  await card(page, n).locator('.report-card-title').click();
  expect(await opened, 'no new browser tab').toBe(false);
  expect(page.url(), 'still on the Reports page').toBe(before);
  await openPreview(card(page, n));
  await expect(card(page, n).locator('th').first(), 'the preview opens in the page').toBeVisible();
});
