import { test } from '../_support/wizard';

// Manual: TC_DRAFT_06. BLOCKED: Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.
test("SE-WIZ-DRAFT-06-DRAFT-AND-RESUME-06-BLOCKED The draft resumes at the right step after a long period of inactivity", async () => {
  test.fixme(true, "Saving a draft means a real draft entity is created on the server (it cannot be deleted from UAT), and resuming needs a second login or a long wait. The wizard saves nothing locally, so this cannot be tested without creating data.");
});
