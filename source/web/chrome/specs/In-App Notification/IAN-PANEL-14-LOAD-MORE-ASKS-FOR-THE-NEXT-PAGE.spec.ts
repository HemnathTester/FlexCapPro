import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PANEL-14-LOAD-MORE-ASKS-FOR-THE-NEXT-PAGE Load More requests the next page and adds its notifications to the list", async ({ page }) => {
  const calls: string[] = [];
  await page.route('**/auth/notification/getNotificationList**', (route) => {
    const u = route.request().url();
    calls.push(u);
    const pg = Number(new URL(u).searchParams.get('page'));
    const body = listBody(pg === 0 ? notes(5) : notes(5, 0, 'Second page').map((n, i) => ({ ...n, id: 810000 + i })), { totalPages: 3 });
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  });
  await openHome(page, 'buyer');
  await openPanel(page);
  await menu(page).getByRole('button', { name: 'Load More' }).click();
  await expect(items(page)).toHaveCount(10);
  expect(calls.some((u) => /page=1(&|$)/.test(u))).toBe(true);
});
