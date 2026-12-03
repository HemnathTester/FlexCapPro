import { test, expect, openEntityWithData, readStats, cards } from './_support/entity';

// Manual: TC_ENT_STATS_01. The tiles must match the cards and each entity's approval / PSP status (data from the same API the page uses).
// KNOWN DEFECT (UAT, rule unconfirmed with the BA): "Pending PSP" shows 2 although only one of the three entities is not PSP verified.
test('SE-ENT-STATS-01-SUMMARY-TILES-MATCH-CARDS Total Businesses, Approved and Pending PSP tiles match the entity cards and their statuses @known-defect', async ({ page }) => {
  const businesses = await openEntityWithData(page);
  const stats = await readStats(page);
  const cardCount = await cards(page).count();

  expect(cardCount, 'one card per business returned by the API').toBe(businesses.length);
  expect(stats.total, 'Total Businesses tile').toBe(cardCount);
  expect(stats.approved, 'Approved tile = cards showing the APPROVED badge').toBe(await page.locator('.entity-header-blue', { hasText: 'APPROVED' }).count());
  const pending = businesses.filter((b) => !b.isPspVerified).length;
  expect(stats.pendingPsp, `Pending PSP tile = entities that are not PSP verified (${pending})`).toBe(pending);
});
