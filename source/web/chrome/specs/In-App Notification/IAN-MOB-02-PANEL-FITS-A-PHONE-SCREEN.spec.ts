import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: page-wise.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-MOB-02-PANEL-FITS-A-PHONE-SCREEN On a phone-size screen the notification panel fits inside the screen", async ({ page }) => {
  await mockList(page, listBody(notes(4)));
  await openHome(page, 'buyer');
  await page.setViewportSize({ width: 390, height: 800 });
  await openPanel(page);
  const m = await menu(page).boundingBox();
  expect(m!.x).toBeGreaterThanOrEqual(-4);
  expect(m!.x + m!.width).toBeLessThanOrEqual(394);
});
