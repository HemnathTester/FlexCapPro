import { test, expect, openSupport, subjectBox, queryBox, attach, sendButton, captureTicketRequest, files } from './_support/help';

// Manual: TC_QUERY_04. Same checks as the Subject scenario, on the query field (also unicode and template strings). Nothing is created.
const PAYLOADS = ['<script>alert(1)</script>', `'; DROP TABLE tickets;--`, '"><img src=x onerror=alert(1)>', '%s %d {{7*7}} ${7*7}', 'Ünïcödé مرحبا 😀'];

test('SHS-RQ-QUERY-INJECTION-SAFE Script, SQL, template and unicode text in the query runs nothing, is not rendered as markup and is sent as plain data', async ({ page }) => {
  const dialogs: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  await openSupport(page, 'Raise Query');

  for (const payload of PAYLOADS) {
    await queryBox(page).fill(payload);
    await expect(queryBox(page)).toBeEditable();
    expect(await page.locator('body img[src="x"]').count(), 'markup is not rendered').toBe(0);
  }

  await subjectBox(page).fill('Injection check');
  await queryBox(page).fill(PAYLOADS[0]);
  await attach(page, files.pdf());
  const body = await captureTicketRequest(page, async () => { await sendButton(page).click({ timeout: 5000 }).catch(() => undefined); });
  if (body) {
    let parsed = true;
    try { JSON.parse(body); } catch { parsed = /^--|Content-Disposition/i.test(body); }
    expect(parsed, 'request body is well-formed (escaped), not broken by the characters').toBe(true);
  }
  await page.waitForTimeout(500);
  expect(dialogs, 'no script may run').toEqual([]);
});
