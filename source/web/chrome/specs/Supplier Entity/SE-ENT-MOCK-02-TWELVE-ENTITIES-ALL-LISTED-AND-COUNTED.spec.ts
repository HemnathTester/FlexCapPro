import { test, expect, openEntity, cards, cardHeader, mutateBusinesses, readStats } from './_support/entity';

// New (UI gap review 2026-10-14). The list answer is repeated locally; nothing is written.
test("SE-ENT-MOCK-02-TWELVE-ENTITIES-ALL-LISTED-AND-COUNTED An account with 12 entities lists 12 numbered cards and the Total Businesses tile reads 12", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  await mutateBusinesses(page, (rows) => Array.from({ length: 12 }, (_, i) => ({ ...rows[0], id: 9000 + i, businessLegalName: `QA ENTITY ${i + 1}` })));
  await openEntity(page);
  await expect(cards(page)).toHaveCount(12);
  await expect(cardHeader(page, 11)).toContainText('QA ENTITY 12');
  expect((await readStats(page)).total, 'Total Businesses').toBe(12);
  expect(pageErrors, 'no page error').toEqual([]);
});
