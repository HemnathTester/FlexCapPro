import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_062.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PANEL-12-A-MESSAGE-WITHOUT-TEXT-IS-NOT-SHOWN-AS-NULL A notification whose message is missing does not display null or undefined", async ({ page }) => {
  await mockList(page, listBody([note(null as unknown as string, { id: 801004 }), note('', { id: 801005 }), ...notes(1)]));
  await openHome(page, 'buyer');
  await openPanel(page);
  const t = (await items(page).allInnerTexts()).join(' | ');
  expect(t).not.toMatch(BAD_TEXT);
});
