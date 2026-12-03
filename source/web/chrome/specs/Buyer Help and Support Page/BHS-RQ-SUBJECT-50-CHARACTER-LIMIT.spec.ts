import { test, expect, openSupport, subjectBox, counters } from './_support/help';

// Manual: TC_SUBJECT_02. Boundary: 49, 50 accepted; 51 and 55 stopped at 50; the counter never passes 50/50.
test('BHS-RQ-SUBJECT-50-CHARACTER-LIMIT The Subject accepts 49 and 50 characters and stops at 50 when 51 or 55 are entered', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  for (const n of [49, 50]) {
    await subjectBox(page).fill('a'.repeat(n));
    expect((await subjectBox(page).inputValue()).length).toBe(n);
    expect((await counters(page))[0]).toBe(`${n}/50 characters`);
  }
  for (const n of [51, 55]) {
    await subjectBox(page).fill('b'.repeat(n));
    expect((await subjectBox(page).inputValue()).length, `${n} characters entered`).toBe(50);
    expect((await counters(page))[0]).toBe('50/50 characters');
  }
  await subjectBox(page).fill('');
  await subjectBox(page).pressSequentially('c'.repeat(55));
  expect((await subjectBox(page).inputValue()).length, 'typing key by key').toBe(50);
});
