import { test, expect, statusSelect, optionList, openSelect, openInvoiceMaster } from './_support/report';

// Manual: extra (live-UI review 2026-10-17). VERIFIED 2026-10-17: PAID and PARTIALLY PAID are each listed twice in the Invoice Status filter (15 options, 13 different).
test("BR-IM-10-STATUS-LIST-HAS-NO-DUPLICATE-OPTIONS Each invoice status is listed once in the status filter @known-defect", async ({ page }) => {
  await openInvoiceMaster(page);
  await openSelect(page, statusSelect(page));
  const options = (await optionList(page).allInnerTexts()).map((o) => o.trim());
  const duplicated = options.filter((o, i) => options.indexOf(o) !== i);
  expect(duplicated, 'statuses listed more than once: ' + duplicated.join(', ')).toEqual([]);
});
