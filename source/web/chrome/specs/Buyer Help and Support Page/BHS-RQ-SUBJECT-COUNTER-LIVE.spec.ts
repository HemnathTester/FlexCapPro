import { test, expect, openSupport, chooseType, subjectBox, counters } from './_support/help';

// Manual: TC_SUBJECT_01. "Card Update/Card Queries" is 24 characters: the counter reads 24/50 and follows every keystroke.
test('BHS-RQ-SUBJECT-COUNTER-LIVE The Subject character counter shows 24/50 for "Card Update/Card Queries" and updates as characters are typed and deleted', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await chooseType(page, 'Card Update/Card Queries');
  expect((await counters(page))[0]).toBe('24/50 characters');

  await subjectBox(page).pressSequentially('abc');
  expect((await counters(page))[0]).toBe('27/50 characters');
  await subjectBox(page).press('Backspace');
  await subjectBox(page).press('Backspace');
  expect((await counters(page))[0]).toBe('25/50 characters');
  await subjectBox(page).fill('');
  expect((await counters(page))[0]).toBe('0/50 characters');
});
