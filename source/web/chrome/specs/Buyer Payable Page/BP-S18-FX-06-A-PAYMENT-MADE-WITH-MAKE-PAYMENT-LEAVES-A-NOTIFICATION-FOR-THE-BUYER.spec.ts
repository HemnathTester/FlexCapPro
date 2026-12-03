import { test, expect, apiGet, BUYER_ID, MP_PREFIX, mpNum } from './_support/payable';

// Manual: extra (payment notifications). Read only: the notification list of the Buyer (the bell). Needs BP_MP_PREFIX. E-mail notices cannot be read here (yopmail Cloudflare check).
test("BP-S18-FX-06-A-PAYMENT-MADE-WITH-MAKE-PAYMENT-LEAVES-A-NOTIFICATION-FOR-THE-BUYER After the Buyer paid an invoice with Make Payment a notification about that payment is in the Buyer notification list", async ({ page }) => {
  test.skip(!MP_PREFIX, 'BP_MP_PREFIX is not set');
  test.setTimeout(4 * 60 * 1000);
  await page.goto('/freightForwarders/payables', { waitUntil: 'domcontentloaded' });
  const msgs: string[] = [];
  for (let p = 0; p < 12; p++) {
    const j = await apiGet(page, `/auth/notification/getNotificationList?page=${p}&businessId=${BUYER_ID}`);
    const list = j.data.notifications as any[];
    if (!list.length) break;
    msgs.push(...list.map((x) => String(x.notificationMessage)));
  }
  console.log('notifications read:', msgs.length, '| about MP invoices:', JSON.stringify(msgs.filter((m) => m.includes(MP_PREFIX))));
  const paid = msgs.filter((m) => m.includes(mpNum('MPA')) && /paid|payment|settled/i.test(m) && !/Threshold Date in/i.test(m));
  expect(paid, 'a notification about the payment of ' + mpNum('MPA')).not.toEqual([]);
});
