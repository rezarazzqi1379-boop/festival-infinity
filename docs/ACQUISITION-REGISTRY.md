# FESTIVAL — Acquisition-first registry
Status: discovery only; no upstream code imported or agent activated.
| Candidate | Upstream | Purpose | Reported license | Gate |
|---|---|---|---|---|
| Refine | https://github.com/refinedev/refine | Admin CRUD | MIT | RTL, Supabase RLS, build |
| React Admin | https://github.com/marmelab/react-admin | Alternative admin | MIT | Compare with Refine; choose one |
| OpenHands | https://github.com/OpenHands/openhands | Coding agent | MIT | isolated runner, model budget, PR only |
| OpenHands SDK | https://github.com/OpenHands/software-agent-sdk | Agent integration | MIT | reuse existing orchestration first |
| Playwright | https://github.com/microsoft/playwright | Browser QA | Apache-2.0 | mobile, RTL, auth |
| ERPNext | https://github.com/frappe/erpnext | Retail reference | GPL-3.0 | API integration and license review |
| Medusa | https://github.com/medusajs/medusa | Commerce reference | Unverified | license and need |
| LangGraph | https://github.com/langchain-ai/langgraph | Durable workflows | MIT | avoid duplicate control plane |
| Renovate | https://github.com/renovatebot/renovate | Dependency updates | AGPL-3.0 | standalone use, no automerge |
| SuperPlane | https://github.com/superplanehq/superplane | Engineering orchestration | mixed metadata | license and overlap review |
| Robin | https://github.com/langchain-ai/open-swe | Coding factory | MIT reported | stability and runtime costs |
Acceptance: pin upstream commit, inspect LICENSE and dependencies, isolate execution, test before adoption, no secrets or business records in public repo. Agents may propose PRs, not deploy or change permissions. Preserve current Supabase/Vercel and existing automation. No production retail transactions until authorized integration and validation.
