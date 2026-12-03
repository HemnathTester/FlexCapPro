import { test, expect, openSaved, openSchedule, nameInput, messageBox, submitSchedule } from './_support/report';

// Manual: TC_SCHED_MSG_03. LIVE (probe): the message box has no limit and the payload is sent as typed.
test("BR-MSG-03-A-LONG-OR-SCRIPT-MESSAGE-IS-LIMITED-AND-CLEANED A 1000-character message is cut or refused, and a <script> message runs nothing @known-defect", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  const dialogs: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  await openSaved(page);
  const d = await openSchedule(page, n);
  await messageBox(d).fill('M'.repeat(1000));
  const kept = (await messageBox(d).inputValue()).length;
  test.info().annotations.push({ type: 'observed', description: `kept ${kept} of 1000 characters, maxlength: ${await messageBox(d).getAttribute('maxlength')}` });
  expect(kept, 'a 1000-character message is limited').toBeLessThan(1000);
  await messageBox(d).fill('<script>alert(2)</script>');
  await nameInput(d).fill('QA message script');
  const wait = page.waitForResponse((r) => /save-schedule/.test(r.url()), { timeout: 15000 }).catch(() => null);
  await submitSchedule(d).click();
  const res = await wait;
  await page.waitForTimeout(1000);
  expect(dialogs, 'no script runs').toEqual([]);
  expect(String(JSON.parse(res?.request().postData() ?? '{}').message ?? ''), 'script text is cleaned or refused').not.toContain('<script');
});
