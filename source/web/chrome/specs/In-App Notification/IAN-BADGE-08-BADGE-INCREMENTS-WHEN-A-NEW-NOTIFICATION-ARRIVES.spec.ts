import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_053, TC_IAN_059.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-BADGE-08-BADGE-INCREMENTS-WHEN-A-NEW-NOTIFICATION-ARRIVES The badge goes from 3 to 4 when a new notification arrives, without a page refresh", async ({ page }) => {
  test.setTimeout(120000);
  const first = notes(3);
  const fresh = [note('A brand new notification', { id: 800099, createdDateTime: new Date().toISOString().replace('Z', '') }), ...first];
  await mockList(page, (n) => listBody(n < 2 ? first : fresh));
  await openHome(page, 'buyer');
  await expect.poll(() => badgeText(page)).toBe('3');
  await expect.poll(() => badgeText(page), { timeout: 45000 }).toBe('4');
});
