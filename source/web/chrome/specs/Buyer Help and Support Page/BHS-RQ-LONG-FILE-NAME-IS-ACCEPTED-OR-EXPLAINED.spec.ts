import { test, expect, openSupport, files, attach, fileNameBox, fileError } from './_support/help';

// extra (page-level gap review 2026-10-21). A first probe was refused with "File content does not match an accepted document type or contains malware."; the script run attached the file, so this was not reproduced (the scan service is rate-limited and the helper waits it out).
test("BHS-RQ-LONG-FILE-NAME-IS-ACCEPTED-OR-EXPLAINED A valid PDF with a 120-character file name is attached or refused with a message that names the real reason", async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await attach(page, files.pdf('a'.repeat(116) + '.pdf'));
  const name = await fileNameBox(page).inputValue();
  const error = (await fileError(page).allInnerTexts()).join(' ');
  expect(name !== '' || /name|long|characters/i.test(error), 'attached, or a message about the name: "' + error.trim() + '"').toBe(true);
});
