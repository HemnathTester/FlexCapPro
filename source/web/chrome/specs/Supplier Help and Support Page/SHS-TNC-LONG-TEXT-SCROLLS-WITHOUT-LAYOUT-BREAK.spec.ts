import { test, expect, openHelp, topTab } from './_support/help';

// Manual: TC_TNC_05. Scroll from top to bottom and back; the layout must hold at every position.
test('SHS-TNC-LONG-TEXT-SCROLLS-WITHOUT-LAYOUT-BREAK Scrolling through the Terms and Privacy Policy text keeps the layout intact at every position', async ({ page }) => {
  await openHelp(page);
  await topTab(page, 'Terms & Conditions').click();
  await expect(page.getByText('Privacy Policy', { exact: true })).toBeVisible();

  const layout = async () => page.evaluate(() => ({
    overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    sidebar: !!document.querySelector('aside') && document.querySelector('aside')!.getBoundingClientRect().width > 0,
  }));
  for (const y of [0, 400, 1200, 5000, 0]) {
    await page.mouse.wheel(0, y === 0 ? -9999 : y);
    await page.waitForTimeout(250);
    const l = await layout();
    expect(l.overflowX, `no sideways overflow after scrolling by ${y}`).toBeLessThanOrEqual(1);
    expect(l.sidebar, 'sidebar stays in place').toBe(true);
  }
  await expect(topTab(page, 'Terms & Conditions')).toBeVisible();
});
