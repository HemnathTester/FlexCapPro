import { test, expect, openEntity, expandCard, cards } from './_support/entity';

// Manual: TC_ENT_MULTI_01. Each registered entity is its own card with its own data; nothing bleeds between cards.
test('SE-ENT-MULTI-01-CARDS-ARE-INDEPENDENT Each of the three registered entities is a separate card with its own data and no data bleeding between cards', async ({ page }) => {
  await openEntity(page);
  await expect(cards(page)).toHaveCount(3);
  const text = [await expandCard(page, 0), await expandCard(page, 1), await expandCard(page, 2)];
  for (let i = 0; i < 3; i++) expect(text[i], `card ${i + 1} has its own Basic Information`).toContain('Basic Information');

  // Different entities, different identifiers.
  expect(text[1]).toContain('FCP-UAE-38');
  expect(text[2]).toContain('FCP-ARE-000843');
  expect(text[0]).not.toContain('FCP-UAE-38');
  expect(text[0]).not.toContain('FCP-ARE-000843');
  // Different bank, different buyers, different stakeholders.
  expect(text[2]).toContain('AJMAN BANK');
  expect(text[0]).not.toContain('AJMAN BANK');
  expect(text[2]).toContain('JOSH BUYERS');
  expect(text[0]).not.toContain('JOSH BUYERS');
  expect(text[0]).toContain('HELVIN PETER SON');
  expect(text[2]).not.toContain('HELVIN PETER SON');
});
