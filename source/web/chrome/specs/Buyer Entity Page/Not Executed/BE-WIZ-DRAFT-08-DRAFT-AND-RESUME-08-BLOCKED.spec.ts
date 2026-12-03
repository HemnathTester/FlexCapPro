import { test } from '../_support/wizard';

// Manual: TC_DRAFT_08. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.
test("BE-WIZ-DRAFT-08-DRAFT-AND-RESUME-08-BLOCKED Resuming lands on the next incomplete step wherever the user stopped", async () => {
  test.fixme(true, "Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.");
});
