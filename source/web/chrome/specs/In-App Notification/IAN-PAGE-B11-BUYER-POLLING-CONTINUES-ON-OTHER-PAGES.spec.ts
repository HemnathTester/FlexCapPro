import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_059.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PAGE-B11-BUYER-POLLING-CONTINUES-ON-OTHER-PAGES The list keeps being refreshed while the user is on another page", async ({ page }) => {
  test.setTimeout(120000);
  const state = await mockList(page, listBody(notes(3)));
  await openHome(page, 'buyer');
  await goMenu(page, 'Help');
  const seen = state.calls;
  await expect.poll(() => state.calls, { timeout: 45000 }).toBeGreaterThan(seen);
});
