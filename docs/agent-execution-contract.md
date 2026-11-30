# Agent execution contract
Status: proposed, not installed.
Reuse existing CI and scheduled research before introducing another runner. Candidate: OpenHands; alternatives evaluated only if necessary.
Engineering: isolated checkout, no production credentials, no direct main writes, PR-only, bounded runtime and spend, stop on budget or failed security gate. Acceptance: one reproducible issue-to-patch run with passing tests and human review.
Research: existing scheduled workflow; evidence and provenance required, no fabricated business data. Acceptance: one verified run under current directive producing a decision-ready artifact.
QA: existing Node tests first, Playwright candidate for browser tests. Acceptance: RTL/mobile and authenticated CRUD checks in preview.
No external runner is active merely because this contract exists. No production promotion without explicit approval.
