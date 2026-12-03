import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra. KNOWN DEFECT KI-IAN-011 (Know Issues): the script asserts the correct behaviour and fails until it is fixed.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-POLL-04-LIST-RECOVERS-AFTER-AN-ERROR After two failed list calls the next good answer fills the badge @known-defect KI-IAN-011", async ({ page }) => {
  test.setTimeout(120000);
  await mockList(page, (n) => (n <= 2 ? 500 : listBody(notes(4))));
  await openHome(page, 'buyer');
  await expect.poll(() => badgeText(page), { timeout: 60000 }).toBe('4');
});
