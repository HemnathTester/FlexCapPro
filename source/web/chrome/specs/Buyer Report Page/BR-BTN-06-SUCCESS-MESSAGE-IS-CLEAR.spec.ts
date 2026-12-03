import { test, expect, openSaved, openSchedule, nameInput, submitSchedule, popupText } from './_support/report';

// Manual: TC_SCHEDBTN_06.
test("BR-BTN-06-SUCCESS-MESSAGE-IS-CLEAR The message after scheduling clearly says the report was scheduled", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  await nameInput(d).fill('QA success message');
  const msg = popupText(page);
  await submitSchedule(d).click();
  const text = await msg;
  test.info().annotations.push({ type: 'observed', description: `message: ${text}` });
  expect(text, 'says the report was scheduled').toMatch(/report.*schedul|schedul.*success/i);
  expect(text, 'no technical text').not.toMatch(/undefined|null|error|exception/i);
});
