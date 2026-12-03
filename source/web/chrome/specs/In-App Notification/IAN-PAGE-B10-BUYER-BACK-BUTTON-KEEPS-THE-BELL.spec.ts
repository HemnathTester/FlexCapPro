import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: page-wise.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PAGE-B10-BUYER-BACK-BUTTON-KEEPS-THE-BELL The bell is still there after going to another page and pressing Back", async ({ page }) => {
  await mockList(page, listBody(notes(3)));
  await openHome(page, 'buyer');
  await goMenu(page, 'Help');
  await page.goBack();
  await expect(page).toHaveURL(/dashboard/);
  await expect(bellBox(page)).toBeVisible({ timeout: 20000 });
  await expect.poll(() => badgeText(page)).toBe('3');
});
