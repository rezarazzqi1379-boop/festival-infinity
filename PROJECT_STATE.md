# Public project state
2026-11-30: repository initialized. Application source migration pending; existing deployed application is not represented by this repository yet. Shared persistence and automated deployment are not verified. Private decision records are maintained separately.

FV-INFRA-007: membership adapter and seven mock-client tests added on isolated development branch; local Node 22.16.0 reproduction passed 7/7. CI configuration expanded; hosted CI and real authentication remain unverified. No production release. Next: recover licensed application source and integrate authenticated UI.

FV-INFRA-008: deployment source inventory located (101 files, complete listing). Core file retrieval returned truncated payloads; do not reconstruct from partial bytes. Source migration remains pending. Hosted PR workflow lookup returned no runs; CI not verified. No production change.

2026-12-05 — Recovery checkpoint FV-CI-20261205-01: hosted push CI for 8cd5c2da944a50af6171217027f70415e6e8f8da (run 47080628797) completed successfully: unit, generated lockfile, npm ci, high-severity audit and build. No committed package-lock.json was found at that ref; reproducible lockfile remains pending. CI success is not evidence of deployment or authenticated end-to-end tests. Private release artifacts and decisions remain in the existing private reference; do not reconstruct or publish them here. Next: recover authorized full source, verify pinned lockfile and integrate existing tested patches before protected preview. No production release.
