# Task Order Proposal (DRAFT TEMPLATE)
## AI Modernization — LLM-Based Knowledge Assistant POC with Production & O&M Options

> **STATUS: FILL-IN TEMPLATE.** Bracketed `[...]` fields require real offeror data before submission. Do not submit with placeholder past performance, rates, or certifications. Structure follows typical GSA Polaris / 8(a) STARS III task-order RFQ volume conventions — **re-map section order to the actual RFQ's instructions (Section L-equivalent) when it drops.**

---

## Cover Page

| Field | Value |
|---|---|
| Solicitation / RFQ No. | [TBD — from GSA eBuy / STARS III portal] |
| Title | AI Modernization: LLM Knowledge Assistant for Research Documentation & Code |
| Issuing agency | [e.g., NASA Ames Research Center, Moffett Field, CA] |
| Vehicle | [GSA Polaris SB Pool ___ / 8(a) STARS III, Contract No. ___] |
| Offeror | [Legal name, e.g., BLU Alteractive LLC] |
| UEI / CAGE | [UEI] / [CAGE] |
| Socioeconomic status | [SB / 8(a) / SDVOSB / WOSB — as certified in SAM.gov] |
| POC | [Name, title, email, phone] |
| Validity | Proposal valid 90 days from submission |

---

## Volume I — Technical

### 1. Executive Summary

[Offeror] will design, deploy, and operate an LLM-based knowledge assistant that lets [Agency] researchers, engineers, and analysts ask natural-language questions across internal research documentation and code repositories and receive **cited, access-controlled, policy-compliant answers**. Our approach de-risks the program with a 12-week proof of concept scored against pre-agreed quantitative acceptance criteria, then scales to production and 1–3 years of O&M under priced options.

Discriminators:
1. **Working demo, not slideware** — we will demonstrate our reference implementation (RAG over public NASA NTRS technical reports + an open-source repository) at orals/kickoff. [Only claim if Phase 0.5 pre-build is done.]
2. **Guardrails as architecture, not prompts** — sensitivity classification at ingest, security-trimmed retrieval enforced in the data layer, answer-time redaction, and full audit logging to the agency SIEM; verified by a red-team test suite delivered with the system.
3. **Deploy anywhere the mission requires** — one codebase, two proven topologies: FedRAMP-authorized managed models (AWS GovCloud Bedrock / GCP Assured Workloads Vertex) or fully self-hosted open-weight models for on-prem/air-gapped enclaves. No data leaves the authorization boundary; no vendor training on government data.
4. **Evidence-gated engineering** — an automated evaluation harness (retrieval hit rate, groundedness, citation precision, refusal correctness) runs in CI; model, prompt, and index changes ship only behind green regression evals, in POC and throughout O&M.
5. **Adoption built in** — an "AI coaching" program for analysts and engineers (onboarding cohorts, train-the-trainer, office hours) so the tool changes how work gets done, not just what's installed.

### 2. Understanding of the Requirement

[Agency]'s researchers lose time re-discovering prior work spread across decades of technical reports, wikis, and legacy code, while retirements drain institutional knowledge. Keyword search cannot synthesize, cannot read code, and cannot enforce classification policy at the answer level. The government requires: solution architecture; data/RAG pipelines; vector databases; classification/redaction guardrails; on-prem and cloud integration; model fine-tuning where justified; user training; and multi-year O&M — delivered under FISMA, agency IT security policy [e.g., NASA NPR 2810.1], NIST AI RMF, Section 508, and CUI handling requirements.

### 3. Technical Approach

(Full requirements decomposition in the attached PRD, `01-PRD.md`; schedule in `02-PLAN_OF_ACTION.md`.)

**3.1 Solution architecture.** Modular services behind an SSO-integrated (SAML/OIDC, PIV-capable) web UI and API: ingestion pipeline → hybrid index (dense vectors + BM25, re-ranked) → RAG orchestrator → model abstraction layer → guardrail input/output scanning → cited response + immutable audit record. Infrastructure as code; identical containers across cloud and on-prem.

**3.2 Data & RAG pipelines.** Connector-based ingestion (SharePoint/Confluence/filesystem + git platforms) with format parsing, OCR, code-aware chunking at function/class boundaries, metadata and ACL capture, and incremental re-indexing. Vector database selected per environment constraints (OpenSearch/pgvector/Milvus), deployed HA in production.

**3.3 Guardrails: classification & redaction.** Ingest-time sensitivity tagging (CUI/export-control/PII candidates via pattern + model detection) with human review queue; retrieval-time security trimming driven by user identity and mirrored source ACLs; answer-time PII redaction per government policy; retrieved content isolated as data (prompt-injection defense); every block/redaction/answer audit-logged and exportable to SIEM. Delivered red-team suite proves: zero exfiltration of access-restricted content across the injection test set; 100% of seeded sensitive items blocked or redacted.

**3.4 Model strategy & fine-tuning.** POC establishes a retrieval-first baseline against a SME-built gold set (≥100 questions). Fine-tuning (PEFT/LoRA adapters) is applied in production only where eval evidence shows retrieval gaps (domain vocabulary, code conventions), through an experiment-tracked, eval-gated pipeline — protecting the government from paying for unnecessary training runs.

**3.5 Cloud & on-prem integration.** Primary: agency's existing [AWS GovCloud / GCP Assured Workloads] landing zone. Alternate: on-prem Kubernetes with GPU nodes, mirrored registries, self-hosted open-weight models for restricted networks. MLOps and monitoring (latency, quality, cost, guardrail triggers) via dashboards integrated with agency ITSM/SIEM.

**3.6 Training — "AI coaching."** Role-based curriculum (researcher, engineer, analyst): cohort onboarding (2×90 min), quick-reference guides, effective-prompting and verification practices (checking citations, recognizing refusal cases), train-the-trainer for sustainability, and recurring office hours through O&M.

**3.7 O&M (Years 1–3).** Scheduled index refresh; model upgrades behind regression evals with government-approved change control; continuous-ATO support (patching, POA&M, annual assessment); tiered user support with SLAs; monthly quality/SLA reporting; quarterly enhancement releases from the user-feedback backlog.

### 4. POC Acceptance Criteria (proposed, binding once negotiated)

| Measure | Target |
|---|---|
| Retrieval hit rate on gold set | ≥ 85% |
| Groundedness / citation precision | ≥ 90% / ≥ 90% |
| Hallucination on should-refuse set | ≤ 2% |
| Seeded sensitive-item leakage | 0 |
| Red-team exfiltration of restricted content | 0 |
| Pilot user satisfaction (SUS) | ≥ 70 |
| Time-to-answer reduction vs. baseline | ≥ 50% |

### 5. Schedule & Milestones

12-week POC: Discovery/PRD sign-off (Wk 2) → weekly demo increments (Wks 3–8) → pilot with ≤25 users + red team (Wks 9–11) → benchmark report, ATO gap analysis, production architecture + ROM, go/no-go readout (Wk 12). Production buildout months 4–9 (Option 1); O&M years 1–3 (Options 2–4). Detail: `02-PLAN_OF_ACTION.md`.

---

## Volume II — Management

**6.1 Management approach.** Named key personnel: Program Manager [name, PMP, clearance level if any] and Solutions Architect [name]. Agile delivery with weekly government demos; monthly CDRL status reports; risk register reviewed with COR biweekly. Quality per our [ISO 9001 / CMMI level, if held — else internal QMS] and a task-order QASP we propose jointly with the COR.

**6.2 Staffing.** POC team of ~5.5 FTE (PM 0.5, Architect 1.0, ML Eng 1.0, Data Eng 1.0, Full-stack 1.0, DevSecOps 0.5, AI Coach 0.25, Security Analyst 0.25). Surge to [N] in production. All personnel U.S. persons; [clearance/Public Trust status]; positions mapped to vehicle labor categories in Volume III.

**6.3 Transition & government dependencies.** Day-1 data call; fallback plan (public-corpus build, contractor sandbox) ensures schedule holds even if enclave or corpus access slips — our schedule risk mitigations are priced in, not change-ordered later.

**6.4 Security management.** ISSO-liaison engaged from Week 1; NIST 800-53 moderate control mapping delivered incrementally; CUI handled per 32 CFR 2002 and agency policy; media sanitization per NIST 800-88 at POC close; incident reporting per [FAR 52.204-21 / agency clause set].

---

## Volume III — Past Performance

> Replace with three real, verifiable citations (contract #, agency, POC contact, value, period, CPARS rating if available). Do **not** fabricate. If limited federal past performance, use the vehicle's rules for commercial relevance and key-personnel experience.

| # | Contract | Customer | Value | Period | Relevance |
|---|---|---|---|---|---|
| 1 | [___] | [___] | [$] | [___] | [LLM/RAG system, similar scale] |
| 2 | [___] | [___] | [$] | [___] | [Federal IT / secure cloud] |
| 3 | [___] | [___] | [$] | [___] | [MLOps / O&M] |

---

## Volume IV — Price

> Structure below is typical; conform CLINs to the RFQ. Rates must come from your awarded vehicle rate tables (Polaris/STARS III ceiling rates) or better. Figures marked ROM are placeholders for internal planning only.

| CLIN | Description | Type | Period | ROM |
|---|---|---|---|---|
| 0001 | POC: discovery, build, pilot, evaluation, readout (FFP milestones: Gate 1/2/3/4) | FFP | 12 weeks | [$350K–$600K ROM] |
| 0002 | POC infrastructure/ODCs (cloud or GPU compute, tooling) | Cost-reimb NTE | 12 weeks | [$25K–$75K ROM] |
| 1001 (Opt 1) | Production buildout: ATO support, corpus expansion, scale-out, fine-tuning where eval-justified, rollout & training | FFP or T&M | 6 months | [$0.8M–$1.5M ROM] |
| 2001 (Opt 2) | O&M Year 1 (support, monitoring, model/index lifecycle, coaching) | FFP monthly | 12 months | [$___] |
| 3001 (Opt 3) | O&M Year 2 | FFP monthly | 12 months | [$___] |
| 4001 (Opt 4) | O&M Year 3 | FFP monthly | 12 months | [$___] |

Pricing assumptions: government furnishes hosting environment and data access per schedule; POC corpus ≤50k documents + 1 repository; pilot ≤25 users; no classified processing; travel [local to Moffett Field / NTE $__].

---

## Assumptions & Exceptions
1. Government provides corpus access, environment (or sandbox approval), and pilot users per `02-PLAN_OF_ACTION.md` Phase 1; slips shift milestones day-for-day after the priced mitigation window.
2. POC data is unclassified; CUI-candidate content is quarantined by the guardrail pipeline pending government review.
3. FedRAMP-authorized model services are available, or the self-hosted path is selected at Gate 1 (no price change for either topology at POC scale).
4. No exceptions taken to the solicitation terms. [Confirm after RFQ review.]

## Compliance Checklist (complete against actual RFQ)
- [ ] Conformance to RFQ volume/page/format instructions
- [ ] SAM.gov registration active; reps & certs current
- [ ] Vehicle eligibility verified (pool/8(a) status) or teaming agreement executed
- [ ] Section 508 approach stated; VPAT commitment
- [ ] CUI / IT security clause flow-downs addressed
- [ ] Key personnel resumes + letters of commitment
- [ ] Past performance POCs notified and reachable
- [ ] Price narrative maps every rate to vehicle ceiling rates
