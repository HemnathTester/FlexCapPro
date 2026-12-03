import { test, expect, openSaved, card, controlsOf, iconsOf } from './_support/report';

// Manual: extra (live-UI review).
test("BR-UI-01-SAVED-REPORTS-TAB-LABELS-AND-ICONS The Saved Reports tab shows both panel titles, Select All, Bulk Action and Adjust Panel, and each card icon has a hover title", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  await expect(page.getByText('Scheduled Reports', { exact: true })).toBeVisible();
  await expect(page.locator('.report-header-controls').first()).toBeVisible();
  for (const p of ['scheduled', 'saved'] as const) {
    await expect(controlsOf(page, p).getByText('Select All')).toBeVisible();
    await expect(controlsOf(page, p).getByText('Bulk Action')).toBeVisible();
    await expect(controlsOf(page, p).locator('i[title="Adjust Panel"]')).toBeVisible();
  }
  expect((await iconsOf(card(page, n))).sort()).toEqual(['Delete', 'Schedule']);
});
