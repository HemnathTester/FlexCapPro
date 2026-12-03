# OBS-BHS-001 — Send Request is enabled for type "Others" without an attachment, but disabled for every other type

- **Severity:** Low
- **Status:** Observation
- **Area:** Help > Support > Raise Query
- **Automated script:** `BHS-RQ-ATTACHMENT-REQUIRED.spec.ts` (passes: asserts the live behaviour)

With the default type "Others", Subject and query filled and no file, Send Request is enabled and pressing it shows "Attachment is required." After choosing any other type, Send stays disabled until a file is attached. Both are enforced (no ticket is created), but the behaviour is inconsistent. Scenario BHS-RQ-ATTACHMENT-REQUIRED passes because it asserts the live behaviour.

Owner decision 2026-10-13: the attachment is mandatory, so the only open point here is the inconsistent Send Request state (enabled for "Others", disabled for every other type).
