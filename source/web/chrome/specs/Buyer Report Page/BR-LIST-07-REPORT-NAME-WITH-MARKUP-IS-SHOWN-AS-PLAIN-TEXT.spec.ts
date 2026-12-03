import { test, expect, openSaved, createReport, removeReport, uniqueName, card } from './_support/report';

// Manual: extra (live-UI review). The account already holds reports named <script>alert(123)</script>: they are listed as text.
test("BR-LIST-07-REPORT-NAME-WITH-MARKUP-IS-SHOWN-AS-PLAIN-TEXT A report named with HTML (an image tag) is shown as text on its card and runs nothing", async ({ page }) => {
  const dialogs: string[] = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); void d.dismiss(); });
  const name = `${uniqueName('X')}<img src=x onerror=alert(1)>`;
  try {
    await createReport(page, name);
    await openSaved(page);
    const c = card(page, name);
    await expect(c.locator('.report-card-title')).toHaveText(name);
    expect(await c.locator('img').count(), 'no image element was created').toBe(0);
    expect(dialogs, 'no script runs').toEqual([]);
  } finally {
    await removeReport(page, name).catch(() => undefined);
  }
});
