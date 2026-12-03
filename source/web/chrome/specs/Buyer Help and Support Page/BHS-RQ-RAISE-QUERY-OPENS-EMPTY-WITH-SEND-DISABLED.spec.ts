import { test, expect, openSupport, subjectBox, queryBox, sendButton, typeDropdown, counters, fileNameBox } from './_support/help';

// extra (page-level gap review 2026-10-21). LIVE: the Support tab itself opens on Query Status; Raise Query is chosen from the sub-tabs.
test("BHS-RQ-RAISE-QUERY-OPENS-EMPTY-WITH-SEND-DISABLED Raise Query opens with type Others, empty Subject and query, counters at 0 and Send Request disabled", async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await expect(typeDropdown(page)).toHaveText(/Others/);
  await expect(subjectBox(page)).toHaveValue('');
  await expect(queryBox(page)).toHaveValue('');
  expect(await counters(page)).toEqual(['0/50 characters', '0/250 characters']);
  await expect(fileNameBox(page)).toHaveValue('');
  await expect(sendButton(page)).toBeDisabled();
});
