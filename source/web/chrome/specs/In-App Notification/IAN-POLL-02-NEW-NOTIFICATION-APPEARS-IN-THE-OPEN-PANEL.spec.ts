import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_059. KNOWN DEFECT KI-IAN-005 (Know Issues): the script asserts the correct behaviour and fails until it is fixed.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-POLL-02-NEW-NOTIFICATION-APPEARS-IN-THE-OPEN-PANEL A new notification shows up at the top of the open panel without a page refresh @known-defect KI-IAN-005", async ({ page }) => {
  test.setTimeout(120000);
  const first = notes(3);
  const fresh = [note('Fresh from another session', { id: 800097, createdDateTime: new Date().toISOString().replace('Z', '') }), ...first];
  await mockList(page, (n) => listBody(n < 3 ? first : fresh));
  await openHome(page, 'buyer');
  await openPanel(page);
  await expect(items(page)).toHaveCount(3);
  await expect(items(page).first(), 'new notification is listed first').toContainText('Fresh from another session', { timeout: 60000 });
  await expect(items(page)).toHaveCount(4);
});
