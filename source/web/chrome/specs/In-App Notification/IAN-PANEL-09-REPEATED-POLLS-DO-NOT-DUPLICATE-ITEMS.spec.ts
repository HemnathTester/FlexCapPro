import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PANEL-09-REPEATED-POLLS-DO-NOT-DUPLICATE-ITEMS The same list coming back on every poll does not add duplicates", async ({ page }) => {
  test.setTimeout(120000);
  const state = await mockList(page, listBody(notes(5)));
  await openHome(page, 'buyer');
  await openPanel(page);
  await expect.poll(() => state.calls, { timeout: 45000 }).toBeGreaterThanOrEqual(3);
  await expect(items(page)).toHaveCount(5);
});
