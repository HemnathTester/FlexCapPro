import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: extra. KNOWN DEFECT KI-IAN-003 (Know Issues): the script asserts the correct behaviour and fails until it is fixed.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-PANEL-15-LOAD-MORE-DISAPPEARS-ON-THE-LAST-PAGE Load More disappears once the last page has been loaded @known-defect KI-IAN-003", async ({ page }) => {
  await page.route('**/auth/notification/getNotificationList**', (route) => {
    const pg = Number(new URL(route.request().url()).searchParams.get('page'));
    const body = listBody(pg === 0 ? notes(5) : notes(5, 0, 'Last page').map((n, i) => ({ ...n, id: 820000 + i })), { totalPages: 2 });
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  });
  await openHome(page, 'buyer');
  await openPanel(page);
  await menu(page).getByRole('button', { name: 'Load More' }).click();
  await expect(items(page)).toHaveCount(10);
  await expect(menu(page).getByRole('button', { name: 'Load More' })).toHaveCount(0);
});
