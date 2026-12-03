import { test } from '../_support/wizard';

// Manual: TC_DRAFT_03. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.
test("SE-WIZ-DRAFT-03-DRAFT-AND-RESUME-03-BLOCKED Uploaded files are still attached after resuming in a new session", async () => {
  test.fixme(true, "Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.");
});
