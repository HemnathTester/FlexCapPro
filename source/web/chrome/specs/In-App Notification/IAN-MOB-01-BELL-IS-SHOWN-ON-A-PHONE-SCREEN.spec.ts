import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: page-wise.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-MOB-01-BELL-IS-SHOWN-ON-A-PHONE-SCREEN On a phone-size screen the bell is still shown with its badge", async ({ page }) => {
  await mockList(page, listBody(notes(4)));
  await openHome(page, 'buyer');
  await page.setViewportSize({ width: 390, height: 800 });
  await expect(bellBox(page)).toBeVisible();
  await expect.poll(() => badgeText(page)).toBe('4');
});
