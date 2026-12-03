import { test } from '../_support/wizard';

// Manual: TC_INVTEMP_INJ01. BLOCKED: Whether a CSV formula or command payload is sanitised happens on the server when the file is stored. The screen cannot show it, and storing a file needs a real draft save (a real entity). Not testable without creating data.
test("SE-WIZ-INVTEMP-INJ01-CSV-FORMULA-INJECTION-BLOCKED A CSV formula/command injection payload is sanitised or rejected with a warning", async () => {
  test.fixme(true, "Whether a CSV formula or command payload is sanitised happens on the server when the file is stored. The screen cannot show it, and storing a file needs a real draft save (a real entity). Not testable without creating data.");
});
