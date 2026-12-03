import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PANEL-07-ARABIC-ACCENTS-AND-EMOJI-ARE-SHOWN-AS-SENT Arabic, accented letters and emoji in a message are shown exactly as sent", async ({ page }) => {
  const text = 'تم دفع الفاتورة INV-١٢٣ — café Zoë 🚀';
  await mockList(page, listBody([note(text, { id: 801003 })]));
  await openHome(page, 'buyer');
  await openPanel(page);
  await expect(items(page).first()).toContainText(text);
});
