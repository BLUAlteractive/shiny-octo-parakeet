# Post-Award Stakeholder Discovery Questionnaire
## Information needed to re-baseline the PRD after award

Run these sessions in Weeks 1–2 post-award (Phase 1 of `02-PLAN_OF_ACTION.md`). Each answer updates the tagged `[STAKEHOLDER]` items in `01-PRD.md`. Sessions are grouped by who can answer; several can be combined into the kickoff.

---

## A. Contracting / COR / Program Office
1. Who are the CO, COR, and technical POC (TPOC), and what is the reporting cadence and format they expect (weekly status, monthly CDRL, demo attendance)?
2. What is the deliverable acceptance process and review turnaround SLA on the government side?
3. Confirm the option structure and funding: is production buildout (Phase 5) and O&M (Phase 6) priced as options on this order or a follow-on?
4. What defines success for *this office* beyond the PRD metrics — what will be briefed up, and to whom?
5. Any organizational-conflict-of-interest or publicity/press constraints we should know about?
6. Badging, facility access, and on-site expectations (days on site at the lab vs. remote)?

**Updates PRD:** §Owner block, deliverable list, Phase gates.

## B. Security / ISSO / Authorizing Official
7. What environment will host the POC — an existing authorized enclave, a new enclave, or is a contractor sandbox with government approval acceptable? Who provisions it and on what timeline?
8. What is the system categorization (FIPS 199) expected for POC and for production, and which overlay applies (e.g., NASA NPR 2810.1 requirements, CUI overlay)?
9. What is the approved model/service list? Are FedRAMP-authorized managed model APIs (Bedrock GovCloud / Vertex Assured Workloads) permitted, or is self-hosted open-weight required? Any prohibited model providers?
10. What are the CUI categories realistically present in candidate corpora (export-controlled/ITAR, proprietary, privacy), and what are the marking conventions actually used in legacy documents (consistent banners, or unmarked)?
11. What is the required redaction policy: block, redact-and-answer, or route-to-review? Who staffs the human review queue?
12. Where must audit logs go (SIEM platform, format, retention), and who reviews guardrail-trigger events?
13. Is there an agency AI governance board / AI use-case inventory process we must register with (per OMB AI guidance)? What artifacts do they require and when?
14. Rules for contractor equipment, remote access, and data egress; media sanitization requirements at POC end.
15. For production: expected ATO path, timeline, and who authors which parts of the security package.

**Updates PRD:** NFR-1, NFR-8, NFR-9, FR-10..FR-14, §7 topology choice, §8 data handling.

## C. Data Owners / Records Management
16. Which corpora are nominated for the POC (systems, sizes, formats, owners), and who signs off on their inclusion?
17. Which git repositories (platform — GitHub Enterprise/GitLab/Bitbucket, on-prem or cloud), languages, and approximate size? Who grants read access?
18. Are there documents that must be **excluded** regardless of markings (personnel, legal, medical, pre-decisional)?
19. What is ground truth for document access control today (SharePoint permissions, share ACLs, group membership)? Can we mirror it, or must we define new ACLs?
20. Records-management constraints: retention schedules, litigation holds, or FOIA considerations affected by creating derived indexes/summaries?
21. Data quality reality check: how much of the corpus is scanned/image PDF vs. digital text? Duplicates and versioning conventions?

**Updates PRD:** §5.1, §8, FR-12.

## D. IT / Infrastructure / Identity
22. Cloud posture: existing AWS GovCloud / GCP Assured Workloads landing zone? Which is preferred, and who operates it?
23. On-prem: is there a Kubernetes (or VM) platform available with GPU capacity? Specs and request process? Internal container registry and artifact mirroring process for (semi-)air-gapped networks?
24. Identity provider details: SAML/OIDC endpoint, PIV/CAC integration, group/role claims available for security trimming; test-IdP availability for the POC.
25. Network paths from the POC environment to source systems (SharePoint/Confluence/git) — connectivity, service accounts, API rate limits, firewall change process and lead time.
26. Monitoring/ITSM integration expectations: ServiceNow (or equivalent) ticketing, existing dashboard/alerting stack.
27. Change management: what approvals are needed to deploy weekly increments to the POC environment?

**Updates PRD:** §7, NFR-7, FR-17, FR-14.

## E. End Users / Pilot Group
28. Nominate the pilot cohort (target ≤25 across scientists, engineers, analysts, PMs). Who is the champion in each group?
29. Top 20 real questions each group wishes they could ask today (seeds the gold evaluation set).
30. What does the current search workflow look like, and how long do typical lookups take (baseline for the time-to-answer study)?
31. Which existing tools must citations link into (SharePoint URLs, git web links, document viewers) so answers are actionable?
32. Preferred training format for AI coaching (live sessions, recorded, office hours) and scheduling constraints.
33. Any user groups with elevated sensitivity needs (e.g., export-controlled programs) that should be excluded from or specially scoped in the pilot?

**Updates PRD:** §4, §8 gold set, FR-16, FR-19, §9 baseline.

## F. Production / O&M Planning (can wait until Phase 4, but ask early if easy)
34. Expected production user population and growth; peak concurrency.
35. Full-corpus scale (document counts, repo counts, growth rate) for capacity/ROM planning.
36. SLA expectations: availability, support hours, response/restore times.
37. Model upgrade policy appetite: how often can we change models/prompts, and what re-approval does a change trigger?
38. Budget cycle constraints for option years; when does the ROM need to be locked to inform the next fiscal year?

**Updates PRD:** NFR-4, NFR-5, Phase 5/6 planning, `04-BID_PROPOSAL.md` option pricing.

---

### Logistics
- Format: 45–60 min sessions per group; send questions 3 business days ahead.
- Output: discovery memo per session → PRD v1.0 re-baseline → government sign-off (Gate 1).
- Any question unanswered by end of Week 2 becomes a tracked assumption in the risk register with a named owner and due date.
