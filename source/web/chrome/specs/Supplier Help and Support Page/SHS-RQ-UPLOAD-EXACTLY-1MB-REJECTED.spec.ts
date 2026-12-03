import { test, expect, openSupport, attach, fileNameBox, fileError, files } from './_support/help';

// Owner decision 2026-10-09: the rule is "File must be less than 1 MB.", so a file of exactly 1 MB (1,048,576 bytes) must be rejected.
// KNOWN DEFECT (UAT): exactly 1 MB is accepted and attached.
test('SHS-RQ-UPLOAD-EXACTLY-1MB-REJECTED A file of exactly 1 MB is rejected because the limit is "less than 1 MB" @known-defect', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await attach(page, files.ofSize(1024 * 1024));
  await expect(fileError(page), 'exactly 1 MB must show the size message').toHaveText(/File must be less than 1 MB\./);
  await expect(fileNameBox(page)).toHaveValue('');
});
