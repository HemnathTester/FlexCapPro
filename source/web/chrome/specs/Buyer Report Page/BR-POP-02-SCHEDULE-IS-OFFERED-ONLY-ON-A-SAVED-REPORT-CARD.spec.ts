import { test, expect, openSaved, card, controlsOf, bulkAction, cardCheck } from './_support/report';

// Manual: TC_SCHEDPOPUP_02. LIVE: there is no separate Schedule button that could be pressed with no report chosen; the icon always belongs to one report.
test("BR-POP-02-SCHEDULE-IS-OFFERED-ONLY-ON-A-SAVED-REPORT-CARD Schedule exists only as an icon on each saved report: not in the panel header and not in Bulk Action", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  expect(await controlsOf(page, 'saved').locator('[title="Schedule"]').count(), 'no Schedule icon in the panel header').toBe(0);
  expect(await card(page, n).locator('i[title="Schedule"]').count(), 'the card has its own Schedule icon').toBe(1);
  await cardCheck(card(page, n)).click();
  await bulkAction(page, 'saved').click();
  const labels = (await page.locator('ul.dropdown-menu .dropdown-item').allInnerTexts()).join(' ');
  expect(labels, 'Bulk Action does not offer a schedule without a report').not.toMatch(/^Schedule/i);
});
