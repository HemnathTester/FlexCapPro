import { test, expect, openSaved, openSchedule, nameInput, messageBox, timeInput } from './_support/report';

// Manual: TC_SCHEDPOPUP_04.
test("BR-POP-04-POPUP-LABELS-ARE-CLEAR-AND-ALIGNED The pop-up shows every field with a clear label, inside the box and lined up on the left", async ({ page, qa }) => {
  const [n] = await qa.make(1);
  await openSaved(page);
  const d = await openSchedule(page, n);
  const box = (await d.boundingBox())!;
  for (const l of [timeInput(d), nameInput(d), messageBox(d)]) {
    const b = (await l.boundingBox())!;
    expect(b.x, 'inside the pop-up').toBeGreaterThan(box.x);
    expect(b.x + b.width, 'inside the pop-up').toBeLessThan(box.x + box.width);
  }
  const lefts = await Promise.all([timeInput(d), nameInput(d), messageBox(d)].map(async (l) => Math.round((await l.boundingBox())!.x)));
  expect(new Set(lefts).size, 'time, name and message boxes start at the same left edge').toBe(1);
  await expect(nameInput(d)).toHaveAttribute('placeholder', 'Report Name*');
  await expect(d.getByText('Attachments')).toBeVisible();
  await expect(d.getByText('Report Time and Frequency')).toBeVisible();
});
