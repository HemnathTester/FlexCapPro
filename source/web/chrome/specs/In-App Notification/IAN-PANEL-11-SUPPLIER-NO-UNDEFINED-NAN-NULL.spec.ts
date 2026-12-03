import { supplierTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_062.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PANEL-11-SUPPLIER-NO-UNDEFINED-NAN-NULL No Supplier notification shows undefined, NaN or null", async ({ page }) => {
  const list = await realList(page, 'supplier');
  await openPanel(page);
  const texts = await items(page).allInnerTexts();
  expect(texts.length).toBe(list.data.notifications.length);
  const bad = texts.filter((t) => BAD_TEXT.test(t) || /\{\{|\}\}|%s|\$\{/.test(t));
  expect(bad, 'messages with undefined / NaN / null / placeholders').toEqual([]);
});
