import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PANEL-05-LONG-MESSAGE-WRAPS-INSIDE-THE-PANEL A very long message wraps and does not push the panel wider", async ({ page }) => {
  const long = 'X'.repeat(300) + ' ' + 'word '.repeat(80);
  await mockList(page, listBody([note(long, { id: 801001 }), ...notes(2)]));
  await openHome(page, 'buyer');
  await openPanel(page);
  const m = await menu(page).boundingBox();
  const it = await items(page).first().boundingBox();
  expect(m!.width).toBeLessThanOrEqual(380);
  expect(it!.width).toBeLessThanOrEqual(m!.width + 1);
  const overflow = await items(page).first().evaluate((el) => el.scrollWidth - el.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
