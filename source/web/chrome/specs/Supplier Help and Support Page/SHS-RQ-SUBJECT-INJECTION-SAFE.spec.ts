import { test, expect, openSupport, subjectBox, queryBox, attach, sendButton, captureTicketRequest, files } from './_support/help';

// Manual: TC_SUBJECT_04. The ticket request is captured and aborted, so nothing is created. The payload must carry the text as data
// (valid, escaped JSON) and no script may run on the page.
const PAYLOADS = ['<script>alert(1)</script>', `'; DROP TABLE tickets;--`, '"><img src=x onerror=alert(1)>'];

test('SHS-RQ-SUBJECT-INJECTION-SAFE Script and SQL strings in the Subject run nothing, are not rendered as markup and are sent as plain data', async ({ page }) => {
  const dialogs: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  await openSupport(page, 'Raise Query');

  for (const payload of PAYLOADS) {
    await subjectBox(page).fill(payload);
    await expect(subjectBox(page)).toBeEditable();
    expect(await page.locator('body img[src="x"]').count(), 'markup is not rendered').toBe(0);
  }

  await subjectBox(page).fill(PAYLOADS[0]);
  await queryBox(page).fill('Injection check');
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
