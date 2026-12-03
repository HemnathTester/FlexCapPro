import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra. KNOWN DEFECT KI-IAN-009 (Know Issues): the script asserts the correct behaviour and fails until it is fixed.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-BELL-06-BELL-CLICK-TOGGLES-THE-PANEL Clicking the bell a second time closes the open panel @known-defect KI-IAN-009", async ({ page }) => {
  await mockList(page, listBody(notes(3)));
  await openHome(page, 'buyer');
  await openPanel(page);
  await bellTrigger(page).click();
  await expect(menu(page)).toBeHidden();
});
