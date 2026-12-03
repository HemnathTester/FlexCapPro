import { test, expect, openSaved, openSchedule, formatPill, nameInput, submitSchedule } from './_support/report';

// Manual: TC_SCHED_FORMAT_03. LIVE: .pdf is preselected, so the manual "leave Attachment Format unselected" cannot happen; the default is checked instead.
test("BR-FMT-03-AN-ATTACHMENT-FORMAT-IS-ALWAYS-SELECTED .pdf is selected from the start and clicking it again cannot leave the format empty", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  const before = await formatPill(d, '.pdf').getAttribute('class');
  expect(before, '.pdf has the selected look at the start').not.toBe(await formatPill(d, '.xlsx').getAttribute('class'));
  await formatPill(d, '.pdf').click();
  expect(await formatPill(d, '.pdf').getAttribute('class'), 'still selected').toBe(before);
  await nameInput(d).fill('QA format default');
  const wait = page.waitForResponse((r) => /save-schedule/.test(r.url()));
  await submitSchedule(d).click();
  expect(JSON.parse((await wait).request().postData() ?? '{}').attachmentType, 'a format is always sent').toBe('pdf');
});
