import { test, expect, openSupport, subjectBox, queryBox, counters } from './_support/help';

// extra (page-level gap review 2026-10-21).
test("BHS-RQ-ACCENTS-ARABIC-AND-EMOJI-ARE-ACCEPTED-AND-COUNTED Accented letters, Arabic and an emoji are accepted in Subject and query and the counters count them", async ({ page }) => {
  await openSupport(page, 'Raise Query');
  const subject = 'Çafé ✓ عربي & "q"';
  const query = 'Arabic عربي and emoji 😀 and accents éèü';
  await subjectBox(page).fill(subject);
  await queryBox(page).fill(query);
  await expect(subjectBox(page)).toHaveValue(subject);
  await expect(queryBox(page)).toHaveValue(query);
  expect(await counters(page)).toEqual([subject.length + '/50 characters', query.length + '/250 characters']);
});
