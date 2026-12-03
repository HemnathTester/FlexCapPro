import { test, expect, openSaved, openSchedule, freqPill, nameInput, submitSchedule } from './_support/report';

// Manual: TC_SCHED_FREQ_03. LIVE: Daily is preselected, so the manual "leave Report Frequency unselected" cannot happen; the default is checked instead.
test("BR-FREQ-03-A-FREQUENCY-IS-ALWAYS-SELECTED Daily is selected from the start and clicking it again cannot leave the frequency empty", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  const before = await freqPill(d, 'Daily').getAttribute('class');
  expect(before, 'Daily has the selected look at the start').not.toBe(await freqPill(d, 'Weekly').getAttribute('class'));
  await freqPill(d, 'Daily').click();
  expect(await freqPill(d, 'Daily').getAttribute('class'), 'still selected after a second click').toBe(before);
  await nameInput(d).fill('QA frequency default');
  const wait = page.waitForResponse((r) => /save-schedule/.test(r.url()));
  await submitSchedule(d).click();
  const res = await wait;
  expect((JSON.parse(res.request().postData() ?? '{}')).scheduleType, 'a frequency is always sent').toBe('Daily');
});
