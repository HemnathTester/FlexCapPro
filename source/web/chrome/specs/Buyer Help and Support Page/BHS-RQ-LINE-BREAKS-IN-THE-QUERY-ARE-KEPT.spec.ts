import { test, expect, openSupport, queryBox } from './_support/help';

// extra (page-level gap review 2026-10-21). VERIFIED 2026-10-21: "line1" + Enter + "line2" becomes "line1 line2" in the box (OQ-BHS-3).
test("BHS-RQ-LINE-BREAKS-IN-THE-QUERY-ARE-KEPT A line break typed in the query stays a line break @known-defect", async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await queryBox(page).fill('line1\nline2');
  expect(await queryBox(page).inputValue(), 'the line break is kept').toContain('\n');
});
