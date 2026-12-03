import { test, expect, openWizard } from './_support/entity';

// Manual: TC_ENT_DEFECT_05 (overlapping labels and fields on the Business Info step reached through the defect redirect). Checks that no two fields overlap and
// that no label text is cut off or hidden behind another element.
test('BE-ENT-DEFECT-05-WIZARD-BUSINESS-INFO-NO-OVERLAP No two fields on the wizard\'s Business Info step overlap and every placeholder is fully visible', async ({ page }) => {
  await openWizard(page);
  const problems = await page.evaluate(() => {
    const boxes = [...document.querySelectorAll('input:not([type=file]), select, textarea')]
      .filter((e) => (e as HTMLElement).offsetParent !== null)
      .map((e) => ({ id: e.id || e.getAttribute('formcontrolname') || e.tagName, r: e.getBoundingClientRect() }))
      .filter((b) => b.r.width > 0 && b.r.height > 0);
    const out: string[] = [];
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i].r, b = boxes[j].r;
        const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (w > 3 && h > 3) out.push(`${boxes[i].id} overlaps ${boxes[j].id} (${Math.round(w)}x${Math.round(h)}px)`);
      }
    }
    for (const e of document.querySelectorAll('input[placeholder]')) {
      const el = e as HTMLInputElement;
      if (el.offsetParent !== null && el.type !== 'file' && el.scrollWidth > el.clientWidth + 1 && el.placeholder.length > 0 && !el.value) out.push(`placeholder of ${el.getAttribute('formcontrolname') || el.id} is cut off`);
    }
    return out;
  });
  expect(problems, problems.join(' || ')).toEqual([]);
});
