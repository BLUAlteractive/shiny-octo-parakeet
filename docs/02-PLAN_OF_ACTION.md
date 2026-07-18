# Plan of Action
## AI Modernization POC — LLM Knowledge Assistant (Federal Research Lab)

Companion to `01-PRD.md` (what we build) and `04-BID_PROPOSAL.md` (what we bid). This document covers **how and when**: pre-award capture, the 12-week POC, and the production/O&M phases that follow.

---

## Phase 0 — Capture & Bid (now → award)

| Step | Action | Owner | Target |
|---|---|---|---|
| 0.1 | Confirm vehicle eligibility: Polaris small-business pool status, or 8(a) certification + STARS III presence. If neither, identify a prime to team with (sub role) | Capture lead | Week 1 |
| 0.2 | Register/verify SAM.gov (UEI, CAGE), reps & certs current | Contracts | Week 1 |
| 0.3 | Monitor the target task order on the vehicle's portal (GSA eBuy / STARS III); get on the agency's sources-sought & industry-day lists (NASA SEWP/GSA notices; NASA Acquisition Internet Service) | Capture lead | Continuous |
| 0.4 | Build past-performance matrix (3 most relevant CPARS-able efforts: AI/ML, federal, similar size) | Capture lead | Week 2 |
| 0.5 | Pre-build the demo: generic version of the POC on **public** NASA technical reports (NTRS) + an open-source repo — becomes both a proposal discriminator and a live demo | Tech lead | Weeks 1–4 |
| 0.6 | Finalize pricing: labor categories mapped to vehicle rates, ROM per CLIN | Pricing | With RFQ |
| 0.7 | Submit bid (Volume structure per `04-BID_PROPOSAL.md`), Q&A participation, orals prep if required | All | Per RFQ dates |

**Gate 0 exit:** award (or teaming agreement signed and prime awarded).

## Phase 1 — Post-Award Discovery & Setup (Weeks 1–2)

- Kickoff with CO/COR/TPOC; confirm deliverable schedule and reporting cadence.
- Run the stakeholder question sessions (`03-STAKEHOLDER_QUESTIONS.md`) — security, data owners, IT/infra, pilot users.
- Re-baseline PRD to v1.0; government sign-off on corpus nomination, guardrail policy, environment choice, and acceptance metrics.
- Environment provisioning started (gov enclave or approved sandbox); accounts, badging, and data-access paperwork in flight.
- Stand up project infrastructure: repo, CI/CD, IaC skeleton, issue tracker; deliver Project Management Plan + Integrated Master Schedule.

**Gate 1 exit:** signed-off PRD v1.0, environment access confirmed or fallback invoked (contractor sandbox / public-corpus start).

## Phase 2 — POC Build (Weeks 3–8)

| Week | Engineering focus | Demo (weekly) |
|---|---|---|
| 3 | Ingestion pipeline: doc connectors, parsing, chunking; index stood up | Docs searchable (keyword + vector) |
| 4 | Code-repo ingestion (code-aware chunking); hybrid retrieval + re-ranking | Code Q&A over pilot repo |
| 5 | RAG orchestration: query rewrite, grounded generation, citations, refusal behavior | End-to-end cited answers |
| 6 | Guardrails I: sensitivity classifier, PII/CUI detection & redaction, review queue | Seeded-item redaction demo |
| 7 | Guardrails II: security-trimmed retrieval (per-user ACL), prompt-injection defenses, audit logging → SIEM | Access-control + red-team demo |
| 8 | UX hardening (508), SSO integration, dashboards; eval harness + gold set complete with SMEs | Full system walkthrough |

Practices: agile sprints (weekly), demo-driven, evals in CI from Week 5, government sees a working increment every week.

**Gate 2 exit:** feature-complete POC; eval harness green on interim thresholds.

## Phase 3 — Pilot & Evaluation (Weeks 9–11)

- Onboard ≤25 pilot users; deliver "AI coaching" onboarding sessions (2 × 90 min per cohort) + quick-reference guides.
- Two structured evaluation cycles: gold-set automated runs + human rubric scoring + time-to-answer task study vs. baseline search.
- Red-team exercise against guardrails (injection, exfiltration, over-refusal balance); ISSO observation invited.
- Weekly triage of user feedback; fixes and re-runs.

**Gate 3 exit:** metrics vs. PRD §9 targets measured and reported.

## Phase 4 — Readout & Transition Decision (Week 12)

Deliver:
1. **Benchmark & findings report** (all PRD §9 metrics, user study results, red-team results).
2. **ATO-readiness gap analysis** (control-by-control vs. NIST 800-53 moderate; agency overlay per `[STAKEHOLDER]`).
3. **Production architecture & scaling plan** (full corpus, full user base, HA, DR).
4. **Production + O&M ROM** and staffing plan.
5. Go/no-go readout briefing to stakeholders.

**Gate 4 exit:** government production decision.

## Phase 5 — Production Buildout (Months 4–9, option period)

- Security package & ATO support; production enclave deployment (IaC-driven, same stack as POC).
- Corpus expansion (all approved sources), connector buildout, full SSO/PIV integration.
- Fine-tuning/adapters **only where Phase 3 evidence shows retrieval gaps**; experiment-tracked, eval-gated.
- Scale/HA hardening; SLA monitoring; runbooks; admin training.
- Organizational rollout with the AI coaching program (train-the-trainer + office hours).

## Phase 6 — O&M (Years 1–3, option periods)

- Model/index lifecycle: scheduled re-index, model upgrades behind regression evals, prompt/config change control.
- Monitoring & response: dashboards, alerting, guardrail-trigger review, monthly quality report vs. SLA.
- Continuous ATO: patching, POA&M management, annual assessment support.
- User support tiers, feedback-driven backlog, quarterly enhancement releases.
- Ongoing AI coaching: new-hire onboarding, quarterly advanced workshops.

---

## Team & Responsibilities (POC phase)

| Role | FTE | Responsibility |
|---|---|---|
| Program/Project Manager (key) | 0.5 | Gov interface, schedule, risk, deliverables |
| Solutions Architect / Tech Lead (key) | 1.0 | Architecture, model layer, security design |
| ML Engineer | 1.0 | RAG pipeline, evals, guardrail models |
| Data Engineer | 1.0 | Connectors, ingestion, index operations |
| Full-stack Engineer | 1.0 | UI, API, SSO, 508 |
| DevSecOps Engineer | 0.5 | IaC, CI/CD, enclave deployment, SIEM |
| AI Coach / Adoption Lead | 0.25 | Training materials, pilot onboarding, user study |
| ISSO-liaison / Security Analyst | 0.25 | Control mapping, gap analysis, red team |

## Top Schedule Risks

1. **Data/environment access** — mitigated by Day-1 data call, fallback public-corpus build (Phase 0.5 pre-build), and contractor sandbox option.
2. **Security review latency** — mitigated by early ISSO engagement (Week 1) and delivering control artifacts incrementally, not at the end.
3. **SME availability for gold set** — mitigated by drafting candidate Q&A from the corpus ourselves and using SME time for review, not authoring.
