import { test } from '../_support/wizard';

// Manual: TC_DRAFT_05. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.
test("SE-WIZ-DRAFT-05-DRAFT-AND-RESUME-05-BLOCKED Another user logging in never sees this user's draft", async () => {
  test.fixme(true, "Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.");
});
