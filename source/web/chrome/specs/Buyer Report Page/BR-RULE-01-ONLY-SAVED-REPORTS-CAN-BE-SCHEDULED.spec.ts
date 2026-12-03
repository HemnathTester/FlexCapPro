import { test, expect, openSaved, openReports, card, cardsOf, iconsOf } from './_support/report';

// Manual: TC_BR_01.
test("BR-RULE-01-ONLY-SAVED-REPORTS-CAN-BE-SCHEDULED Every Saved Reports card offers Schedule; the unsaved Invoice Master and the already scheduled cards do not", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const saved = cardsOf(page, 'saved');
  for (let i = 0; i < (await saved.count()); i++) expect(await iconsOf(saved.nth(i)), `saved card ${i + 1}`).toContain('Schedule');
  const sched = cardsOf(page, 'scheduled');
  for (let i = 0; i < (await sched.count()); i++) expect(await iconsOf(sched.nth(i)), `scheduled card ${i + 1}`).not.toContain('Schedule');
  await openReports(page);
  expect(await page.locator('[title="Schedule"]').count(), 'no Schedule on the unsaved Invoice Master').toBe(0);
  expect(n.length).toBeGreaterThan(0);
});
