import { test, expect, openWizardAt, expectNoWrites, reviewText } from './_support/wizard';

// Manual: TC_REVIEW_01.
test("BE-WIZ-REVIEW-01-REVIEW-SHOWS-ALL-DATA The Review & Submit page shows the data entered in every step", async ({ page }) => {
  const w = await openWizardAt(page, 'review');
  // LIVE (Buyer): no Bank Account or Compliance sections on the review; the file step is called "Payable Template".
  const text = await reviewText(page);
  const expected = ['QA AUTOMATION ENTITY 01', 'RE7437853878348', 'REH93949234', 'PO-56 STREET, GYNE BUILDING', 'Near Al Barsha', 'DUBAI', '687376', 'United Arab Emirates', '666464566', 'be-wiz.png', 'Sergey Kovalenko', '100%', 'Passport: A1234567', 'Rehan', 'Head of Management', 'rehan.airlines@rehanairlines.com', '784198012345671', 'Dinesh', 'admin@qaautomation.com', '784199012345671', 'CSV Invoice Template'];
  for (const t of expected) expect(text, `the review shows "${t}"`).toContain(t);
  for (const s of ['Business Information', 'Commercial License', 'Articles of Association', 'Stakeholder Details', 'Authorized Signatory', 'Account Admin', 'Payable Template']) expect(text, `section "${s}"`).toContain(s);
  expectNoWrites(w);
});
