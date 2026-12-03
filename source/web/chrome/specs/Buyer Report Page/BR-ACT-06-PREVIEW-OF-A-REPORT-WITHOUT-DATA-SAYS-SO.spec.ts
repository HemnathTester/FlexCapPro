import { test, expect, openSaved, card, expandIcon } from './_support/report';

// Manual: TC_ACTION_06. The data request behind the preview is answered locally with an empty list; nothing is written.
test("BR-ACT-06-PREVIEW-OF-A-REPORT-WITHOUT-DATA-SAYS-SO A report whose data is empty shows a \"no data\" message in its preview, not a blank area", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  await page.route(/\/auth\/invoice\/filter/, async (route) => {
    const res = await route.fetch().catch(() => null);
    if (!res) return; // the test ended while the request was still running
    const body = await res.json().catch(() => null);
    const empty = (o: any): any => { if (Array.isArray(o)) return []; if (o && typeof o === 'object') { for (const k of Object.keys(o)) if (Array.isArray(o[k])) { o[k] = []; return o; } else if (o[k] && typeof o[k] === 'object') { const r = empty(o[k]); if (r) o[k] = r; } } return o; };
    await route.fulfill({ response: res, json: empty(body) }).catch(() => undefined);
  });
  const c = card(page, n);
  await expandIcon(c).click();
  await page.waitForTimeout(2500);
  const text = (await c.innerText()).replace(/\s+/g, ' ');
  expect(text, 'a "no data" message is shown').toMatch(/no (data|records?|invoices?)|nothing|empty/i);
});
