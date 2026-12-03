import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra. KNOWN DEFECT KI-IAN-004 (Know Issues): the script asserts the correct behaviour and fails until it is fixed.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-READ-10-UNREAD-FILTER-SURVIVES-THE-NEXT-POLL The Unread filter stays applied when the page refreshes the list in the background @known-defect KI-IAN-004", async ({ page }) => {
  test.setTimeout(120000);
  const state = await mockList(page, listBody(notes(6, 2)));
  await openHome(page, 'buyer');
  await openPanel(page);
  await filterPill(page, 'Unread').click();
  await expect(items(page)).toHaveCount(4);
  const seen = state.calls;
  await expect.poll(() => state.calls, { timeout: 45000 }).toBeGreaterThan(seen);
  await page.waitForTimeout(1500);
  await expect(items(page), 'the read notifications must not come back under Unread').toHaveCount(4);
});
