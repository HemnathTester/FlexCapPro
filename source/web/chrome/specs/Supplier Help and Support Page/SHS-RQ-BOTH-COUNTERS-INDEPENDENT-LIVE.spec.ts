import { test, expect, openSupport, subjectBox, queryBox, counters } from './_support/help';

// Manual: TC_NOTIF_03. Both counters are visible together and each follows only its own field while typing.
test('SHS-RQ-BOTH-COUNTERS-INDEPENDENT-LIVE The Subject and query counters are both shown and each updates independently while typing', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  expect(await counters(page)).toEqual(['0/50 characters', '0/250 characters']);
  await subjectBox(page).pressSequentially('Hello');
  expect(await counters(page)).toEqual(['5/50 characters', '0/250 characters']);
  await queryBox(page).pressSequentially('Query text here');
  expect(await counters(page)).toEqual(['5/50 characters', '15/250 characters']);
  await subjectBox(page).click();
  await subjectBox(page).press('End'); // the Subject drops a leading space typed at the start, so continue from the end
  await subjectBox(page).pressSequentially(' again');
  expect(await counters(page)).toEqual(['11/50 characters', '15/250 characters']);
  await queryBox(page).press('Backspace');
  expect(await counters(page)).toEqual(['11/50 characters', '14/250 characters']);
});
