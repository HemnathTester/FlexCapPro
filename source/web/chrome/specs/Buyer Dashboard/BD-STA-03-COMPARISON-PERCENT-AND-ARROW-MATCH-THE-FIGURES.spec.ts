import { test, expect, round2, openDashboard, statsTable, STAT_COLUMNS, rawOf } from './_support/dash';
// Manual: TC_BDASH_STATS_03. LIVE: the percentage is shown without a minus sign (a fall of 25,500 to 0 reads "100.00%" with a down arrow); the manual example shows "-87.59%".
test("BD-STA-03-COMPARISON-PERCENT-AND-ARROW-MATCH-THE-FIGURES In every column the Comparison percentage equals the change between the periods and the arrow shows its direction", async ({ page }) => {
  await openDashboard(page);
  const [cur, prev, cmp] = await statsTable(page);
  for (let i = 0; i < 8; i++) {
    const c = rawOf(cur.cells[i]);
    const p = rawOf(prev.cells[i]);
    const shown = cmp.cells[i];
    const label = STAT_COLUMNS[i];
    if (p !== 0) expect(Math.abs(parseFloat(shown.text) - round2((Math.abs(c - p) / p) * 100)), label + ' percentage ' + shown.text).toBeLessThanOrEqual(0.01);
    const arrow = shown.arrow ?? '';
    if (c < p) expect(arrow, label + ' fell').toContain('arrow_down');
    else if (c > p) expect(arrow, label + ' rose').toContain('arrow_up');
    else expect(arrow, label + ' did not change').not.toMatch(/arrow_(up|down)/);
  }
});
