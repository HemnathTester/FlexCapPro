import { test, expect, openSaved, card, openPreview } from './_support/report';

// Manual: extra (live-UI review).
test("BR-SAVE-04-A-REPORT-SAVED-FROM-THE-UNTOUCHED-VIEW-HAS-DATA A report saved from the untouched Invoice Master view (after the table has loaded) shows its data when opened", async ({ page, qa }) => {
  const [n] = await qa.make(1, { raw: true });
  await openSaved(page);
  const c = card(page, n);
  await openPreview(c);
  expect(await c.locator('td').count(), 'and cells').toBeGreaterThan(0);
});
