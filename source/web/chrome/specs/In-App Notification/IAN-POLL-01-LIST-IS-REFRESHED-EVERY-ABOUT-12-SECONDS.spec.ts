import { buyerTest as test, expect, openHome, realList, openPanel, items, unreadItems, badgeText, badge, bellBox, bellTrigger, menu, filterPill, markAllLink, emptyText, mockList, statefulServer, listBody, notes, note, markCalls, answerMarkAsRead, goMenu, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_059.
// All list / mark-as-read calls in this script are answered locally or only read: UAT data is never changed.
test("IAN-POLL-01-LIST-IS-REFRESHED-EVERY-ABOUT-12-SECONDS The notification list is refreshed in the background about every 12 seconds", async ({ page }) => {
  test.setTimeout(120000);
  const times: number[] = [];
  await page.route('**/auth/notification/getNotificationList**', (route) => { times.push(Date.now()); return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(listBody(notes(2))) }); });
  await openHome(page, 'buyer');
  await expect.poll(() => times.length, { timeout: 60000 }).toBeGreaterThanOrEqual(4);
  const gaps = times.slice(1).map((t, i) => (t - times[i]) / 1000);
  for (const g of gaps) { expect(g).toBeGreaterThan(8); expect(g).toBeLessThan(18); }
});
