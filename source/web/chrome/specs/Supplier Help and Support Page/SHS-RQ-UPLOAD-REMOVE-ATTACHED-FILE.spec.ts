import { test, expect, openSupport, attach, fileNameBox, removeFileIcon, files } from './_support/help';

// Manual: TC_UPLOAD_02. The red x removes the attachment and the field returns to its empty state.
test('SHS-RQ-UPLOAD-REMOVE-ATTACHED-FILE The remove icon detaches the file and returns the upload field to its empty state', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await attach(page, files.pdf('shs-remove-me.pdf'));
  await expect(fileNameBox(page)).toHaveValue('shs-remove-me.pdf');
  await removeFileIcon(page).click();
  await expect(fileNameBox(page)).toHaveValue('');
  await expect(fileNameBox(page)).toHaveAttribute('placeholder', /Upload your file \(Max size: 1 MB/);
  await expect(removeFileIcon(page), 'x gives way to the plus icon').toHaveCount(0);
  await expect(page.locator('.plus-icon-circle')).toBeVisible();
});
