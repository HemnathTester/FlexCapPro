import { plainTest as test, expect, listFor, msgs, invoiceOf, amountOf, day, TEMPLATE, signedInContext, openHome, BAD_TEXT } from './_support/notif';

// Manual: TC_IAN_061.
// READ ONLY. Checks the notifications that the earlier real UAT events (invoices raised, paid, rejected, withdrawn, ...) left in the notification centre of the two test accounts. Nothing is created or changed.
test("IAN-SEG-05-SUPPLIER-CANNOT-READ-THE-BUYERS-LIST A signed-in supplier asking for the buyer's notification list gets nothing of the buyer's", async ({ browser }) => {
  const sup = await listFor(browser, 'supplier');
  const buy = await listFor(browser, 'buyer');
  const MB = (n: { notificationMessage: string }) => /MILTON BUYERS/.test(n.notificationMessage);
  const target = buy.data.notifications;
  const own = sup.data.notifications;
  const context = await signedInContext(browser, 'supplier');
  try {
    const page = await context.newPage();
    let origin = '';
    page.on('request', (r) => { if (/getNotificationList/.test(r.url()) && !origin) origin = new URL(r.url()).origin; });
    await openHome(page, 'supplier');
    const res = await page.request.get(origin + '/auth/notification/getNotificationList?page=0&businessId=' + target[0].businessId);
    const body = await res.json().catch(() => ({ data: { notifications: [] } }));
    const got = (body?.data?.notifications ?? []) as { id: number }[];
    const foreign = got.filter((n) => target.some((t) => t.id === n.id));
    expect(foreign.length, 'notifications of the other account returned (HTTP ' + res.status() + ')').toBe(0);
    expect(own.length).toBeGreaterThan(0);
  } finally {
    await context.close();
  }
});
