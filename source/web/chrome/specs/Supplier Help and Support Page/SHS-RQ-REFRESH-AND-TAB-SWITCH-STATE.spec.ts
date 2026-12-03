import { test, expect, openSupport, fillQuery, attach, subTab, topTab, subjectBox, queryBox, fileNameBox, counters, files } from './_support/help';

// Edge: refresh and tab switching in the middle of a draft. The form must stay usable and consistent: no stale half-state,
// counters always match the fields.
test('SHS-RQ-REFRESH-AND-TAB-SWITCH-STATE A refresh or a tab switch in the middle of a draft leaves a usable, consistent Raise Query form', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await fillQuery(page, 'Draft subject', 'Draft query text');
  await attach(page, files.pdf());

  // Switching sub-tab and back.
  await subTab(page, 'Query Status').click();
  await expect(page.getByText('Your Queries')).toBeVisible();
  await subTab(page, 'Raise Query').click();
  await expect(subjectBox(page)).toBeVisible();
  const kept = await subjectBox(page).inputValue();
  const [subjectCounter, queryCounter] = await counters(page);
  expect(subjectCounter, 'counter matches the Subject after switching back').toBe(`${kept.length}/50 characters`);
  expect(queryCounter, 'counter matches the query after switching back').toBe(`${(await queryBox(page).inputValue()).length}/250 characters`);

  // Switching top tab and back.
  await topTab(page, 'FAQ').click();
  await topTab(page, 'Support').click();
  await subTab(page, 'Raise Query').click();
  await expect(subjectBox(page)).toBeVisible();

  // Refresh: the page returns to the Help landing view and the form can be used from scratch.
  await page.reload();
  await expect(page).toHaveURL(/\/help$/);
  await expect(topTab(page, 'FAQ')).toHaveClass(/active/);
  await topTab(page, 'Support').click();
  await subTab(page, 'Raise Query').click();
  await expect(subjectBox(page)).toHaveValue('');
  await expect(queryBox(page)).toHaveValue('');
  await expect(fileNameBox(page)).toHaveValue('');
  expect(await counters(page)).toEqual(['0/50 characters', '0/250 characters']);
  await fillQuery(page, 'After refresh', 'Works after refresh');
  expect((await counters(page))[0]).toBe('13/50 characters');
});
