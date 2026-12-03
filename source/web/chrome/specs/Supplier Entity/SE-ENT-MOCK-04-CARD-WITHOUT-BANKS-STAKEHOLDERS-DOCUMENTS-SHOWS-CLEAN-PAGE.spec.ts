import { test, expect, openEntity, expandCard, mutateBusinesses } from './_support/entity';

// New (UI gap review 2026-10-14). The list answer is changed locally (the three lists emptied).
test("SE-ENT-MOCK-04-CARD-WITHOUT-BANKS-STAKEHOLDERS-DOCUMENTS-SHOWS-CLEAN-PAGE A card with no bank accounts, no stakeholders and no documents opens without errors and without \"undefined\" or \"null\" text", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  await mutateBusinesses(page, (rows) => rows.map((r, i) => (i === 0 ? { ...r, stakeholders: [], businessBankMappings: [], businessDocumentMappings: [] } : r)));
  await openEntity(page);
  const text = await expandCard(page, 0);
  expect(text, 'no raw technical text').not.toMatch(/undefined|\bnull\b|NaN|\[object/i);
  expect(text).toContain('Bank Account Information');
  expect(text).toContain('Stakeholders');
  expect(pageErrors, 'no page error').toEqual([]);
});
