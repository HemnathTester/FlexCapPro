import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_059.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PAGE-B12-BUYER-NEW-NOTIFICATION-ARRIVES-ON-ANOTHER-PAGE A notification that arrives while the user is on another page raises the badge there", async ({ page }) => {
  test.setTimeout(120000);
  const first = notes(2);
  const fresh = [note('Arrived while on Help', { id: 800098, createdDateTime: new Date().toISOString().replace('Z', '') }), ...first];
  await mockList(page, (n) => listBody(n < 3 ? first : fresh));
  await openHome(page, 'buyer');
  await goMenu(page, 'Help');
  await expect.poll(() => badgeText(page), { timeout: 60000 }).toBe('3');
  await openPanel(page);
  await expect(items(page).filter({ hasText: 'Arrived while on Help' })).toHaveCount(1);
});
