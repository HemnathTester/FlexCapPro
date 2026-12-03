import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PANEL-06-HTML-IN-A-MESSAGE-IS-SHOWN-AS-TEXT HTML inside a notification message is shown as plain text and never runs", async ({ page }) => {
  let dialogs = 0;
  page.on('dialog', (d) => { dialogs++; d.dismiss(); });
  await mockList(page, listBody([note('<img src=x onerror=alert(1)> <b>bold</b> <script>alert(2)</script>', { id: 801002 })]));
  await openHome(page, 'buyer');
  await openPanel(page);
  await expect(items(page).first()).toContainText('<img src=x onerror=alert(1)>');
  await expect(items(page).first().locator('img, b, script')).toHaveCount(0);
  expect(dialogs).toBe(0);
});
