# Product Requirements Document (PRD)
## LLM-Based Knowledge Assistant for Federal Research Lab — Proof of Concept

| | |
|---|---|
| **Program** | AI Modernization for Federal Research Laboratory (target: NASA Ames Research Center, Moffett Field, CA or comparable) |
| **Vehicle** | GSA Polaris (Small Business Pool) or 8(a) STARS III (if 8(a) certified) |
| **Document status** | DRAFT — pre-award. Sections marked `[STAKEHOLDER]` require post-award discovery (see `03-STAKEHOLDER_QUESTIONS.md`) |
| **Version** | 0.1 |
| **Date** | July 2026 |
| **Owner** | [Offeror PM name] |

---

## 1. Problem Statement

Federal research labs hold decades of institutional knowledge scattered across internal research documentation (technical reports, papers, wikis, SharePoint/Confluence), engineering artifacts, and source code repositories. Researchers and engineers spend significant time re-discovering prior work, locating subject-matter experts, and reverse-engineering legacy code. Institutional knowledge is lost as senior staff retire.

Existing enterprise search is keyword-based, does not understand code, does not synthesize answers, and cannot enforce classification/redaction rules at the answer level.

**Opportunity:** An LLM-based knowledge assistant with retrieval-augmented generation (RAG) can let staff ask natural-language questions across documentation and code, receive cited, access-controlled answers, and dramatically reduce time-to-knowledge — while guardrails ensure CUI/export-controlled/PII content is never exposed to unauthorized users.

## 2. Goals

### POC Goals (this document's primary scope)
1. Demonstrate end-to-end RAG over a representative, **unclassified/non-CUI** corpus (documents + at least one code repository).
2. Demonstrate answer quality: grounded responses with inline citations linking back to source documents/code, measured against a curated evaluation set.
3. Demonstrate guardrails: automated ingest-time classification tagging, PII/CUI detection and redaction, prompt-injection resistance, and answer-time access-control filtering.
4. Demonstrate deployability in both cloud (AWS GovCloud / GCP Assured Workloads) and on-prem (containerized, air-gap-capable) topologies.
5. Demonstrate MLOps foundations: pipeline reproducibility, evaluation harness, drift/quality monitoring, audit logging.
6. Produce the artifacts the government needs to make a production go/no-go decision: benchmark results, ATO-readiness gap analysis, production architecture, and ROM cost.

### Production Goals (post-award, informs POC design)
- Scale to the lab's full authorized corpora and user base (SSO-integrated, role-aware).
- Fine-tuned/adapted models where retrieval alone is insufficient (domain vocabulary, code conventions).
- 1–3 years O&M: model/index refresh, monitoring, user support, continuous ATO compliance.
- "AI coaching" enablement program for analysts and engineers.

## 3. Non-Goals (POC)
- No processing of classified information (POC corpus is unclassified, releasable-internal only).
- No autonomous agent actions (no code commits, no email sending, no ticket creation) — answer/synthesize/cite only.
- No fine-tuning in the POC unless the evaluation shows retrieval alone cannot meet quality targets (fine-tuning is a production-phase activity).
- No replacement of existing search/records systems; the assistant augments them.
- Not a public-facing service; internal authenticated users only.

## 4. Users and Personas

| Persona | Needs | POC representation |
|---|---|---|
| Research scientist | Find prior studies, methods, results; synthesize across reports | 5–10 pilot users `[STAKEHOLDER]` |
| Software/systems engineer | Understand legacy code, find owners, locate design docs | 5–10 pilot users |
| Analyst | Cross-corpus questions, summaries, comparisons | 2–5 pilot users |
| Program manager | Status/summary queries, institutional history | 1–2 pilot users |
| ISSO / security officer | Assurance that classification, redaction, audit, and access rules are enforced | Reviewer of guardrail demos and audit logs |
| System administrator | Deploy, monitor, patch, manage index refresh | Ops runbook consumer |

## 5. Functional Requirements

Priority: **M** = must-have for POC, **S** = should-have for POC, **P** = production phase.

### 5.1 Ingestion & Data Pipelines
- **FR-1 (M)** Ingest document formats: PDF, DOCX, PPTX, HTML, Markdown, plain text. Configurable connectors; POC includes filesystem/object-store connector plus one enterprise source (e.g., Confluence or SharePoint export) `[STAKEHOLDER: which source]`.
- **FR-2 (M)** Ingest git repositories: code-aware chunking (function/class boundaries), README/docstring extraction, language coverage for the pilot repo's languages `[STAKEHOLDER: which repo/languages]`.
- **FR-3 (M)** Ingest-time metadata capture: source system, path/URL, author (if available), last-modified, document type, and **sensitivity label** (see FR-10).
- **FR-4 (M)** Incremental re-indexing: detect changed/new/deleted sources; no full rebuild required for updates.
- **FR-5 (S)** OCR for scanned PDFs.
- **FR-6 (P)** Additional connectors (email archives, ticketing, CAD/engineering data, lab notebooks).

### 5.2 Retrieval & Generation
- **FR-7 (M)** Hybrid retrieval: dense vector search + keyword/BM25, with re-ranking. Vector DB deployable both in cloud and on-prem (e.g., pgvector/OpenSearch/Milvus — final selection per environment constraints `[STAKEHOLDER]`).
- **FR-8 (M)** Grounded answers with inline citations; every factual claim traceable to a retrieved chunk; "I don't know / not in corpus" behavior when retrieval confidence is low (no fabricated answers).
- **FR-9 (M)** Model abstraction layer: swappable between (a) FedRAMP-authorized managed model APIs (e.g., AWS Bedrock in GovCloud, Vertex AI in Assured Workloads) and (b) self-hosted open-weight models for on-prem/air-gapped deployment. No data leaves the authorization boundary.
- **FR-9a (S)** Conversation memory within a session; multi-turn clarification.
- **FR-9b (S)** Code-specific answering: explain function/module, find usage examples, locate definition, summarize diff history.

### 5.3 Guardrails: Classification, Redaction, Access Control
- **FR-10 (M)** Ingest-time sensitivity classifier: tag chunks as e.g. `PUBLIC / INTERNAL / CUI-candidate / EXPORT-CONTROLLED-candidate` using pattern + model-based detection (CUI markings, ITAR/EAR indicators, PII). Candidate flags route to human review queue; nothing auto-releases.
- **FR-11 (M)** PII detection & redaction at ingest and at answer-time (names, SSNs, contact info per configurable policy) `[STAKEHOLDER: redaction policy]`.
- **FR-12 (M)** Retrieval-time access filtering: user identity/role determines which chunks are retrievable; enforced in the retrieval layer (security trimming), not by prompt instructions.
- **FR-13 (M)** Prompt-injection and jailbreak defenses: input/output filtering, retrieved-content isolation (retrieved text treated as data, not instructions), red-team test suite included in the eval harness.
- **FR-14 (M)** Full audit logging: who asked what, what was retrieved, what was answered, what was redacted/blocked; exportable to SIEM `[STAKEHOLDER: SIEM target]`.
- **FR-15 (P)** Human-in-the-loop review workflows for reclassification and redaction appeals.

### 5.4 User Experience
- **FR-16 (M)** Web chat UI: question box, streamed answers, citation links opening source documents, feedback control (thumbs up/down + comment).
- **FR-17 (M)** Authentication via lab SSO (SAML/OIDC; PIV/CAC-compatible IdP in production; POC may use a test IdP) `[STAKEHOLDER: IdP details]`.
- **FR-18 (M)** Section 508 / WCAG 2.1 AA accessible UI.
- **FR-19 (S)** Collections/scoping: user can restrict a query to a corpus subset (e.g., one program's documents, one repo).
- **FR-20 (P)** API access for integration into IDEs and existing portals.

### 5.5 MLOps, Monitoring, Administration
- **FR-21 (M)** Versioned, reproducible pipelines (ingest config, chunking params, embedding model, prompt templates, LLM version all pinned and recorded per answer).
- **FR-22 (M)** Evaluation harness: curated Q&A gold set (target ≥100 questions built with pilot SMEs), automated metrics (retrieval hit rate, groundedness/faithfulness, answer relevance, citation precision) + human rubric scoring.
- **FR-23 (M)** Operational dashboards: latency, error rates, token/compute consumption, query volume, feedback trends, guardrail trigger counts.
- **FR-24 (S)** Canary/regression evals run on every model, prompt, or index change.
- **FR-25 (P)** Fine-tuning/adapter pipeline (PEFT/LoRA) with experiment tracking, for domain adaptation where evals justify it.

## 6. Non-Functional Requirements

| ID | Requirement | POC target | Production target |
|---|---|---|---|
| NFR-1 | Security baseline | Deployable per NIST SP 800-53 moderate controls; POC in an isolated enclave | FISMA Moderate ATO; agency policy (e.g., NASA NPR 2810.1) `[STAKEHOLDER]` |
| NFR-2 | Data residency | All data and inference within US regions / gov boundary; no vendor training on gov data | Same, contractually flowed down |
| NFR-3 | Latency | First token < 3 s, full answer < 15 s (p90) on POC corpus | p90 < 10 s at production scale |
| NFR-4 | Availability | Business hours, best effort | 99.5% `[STAKEHOLDER: SLA]` |
| NFR-5 | Scale | ~50k documents + 1 repo, ≤ 25 pilot users | Full corpora, 1,000+ users `[STAKEHOLDER: volumes]` |
| NFR-6 | Accessibility | Section 508 / WCAG 2.1 AA | Same, with VPAT |
| NFR-7 | Portability | Single deployment stack (containers/IaC) targeting AWS GovCloud **and** on-prem K8s | Same, plus GCP Assured Workloads option |
| NFR-8 | Auditability | Complete per-query audit trail retained for POC duration | Retention per agency records schedule `[STAKEHOLDER]` |
| NFR-9 | AI risk management | Aligned to NIST AI RMF 1.0; model cards + data statements delivered | Full AI RMF profile; agency AI governance board artifacts `[STAKEHOLDER]` |

## 7. Architecture Overview (POC)

```
                        ┌─────────────────────────────────────────────┐
                        │              User (SSO/OIDC)                │
                        └──────────────────┬──────────────────────────┘
                                           │ HTTPS
                    ┌──────────────────────▼──────────────────────┐
                    │   Web UI + API Gateway (authn/authz, 508)   │
                    └──────────────────────┬──────────────────────┘
                                           │
              ┌────────────────────────────▼───────────────────────────┐
              │            Orchestration / RAG service                 │
              │  query rewrite → retrieve (security-trimmed) →         │
              │  re-rank → guardrail input scan → LLM → guardrail      │
              │  output scan (redaction, groundedness) → cite → log    │
              └───────┬──────────────────┬─────────────────┬───────────┘
                      │                  │                 │
        ┌─────────────▼────┐   ┌─────────▼────────┐   ┌────▼─────────────┐
        │  Vector + keyword │   │  LLM layer       │   │  Audit & metrics │
        │  index (hybrid)   │   │  (Bedrock/Vertex │   │  store → SIEM /  │
        │                   │   │  or self-hosted) │   │  dashboards      │
        └─────────▲────────┘   └──────────────────┘   └──────────────────┘
                  │
   ┌──────────────┴───────────────────────────────┐
   │  Ingestion pipeline (batch + incremental)    │
   │  connectors → parse/OCR → chunk (doc & code) │
   │  → sensitivity classify/redact → embed →     │
   │  index w/ ACL + metadata                     │
   └──────────────▲───────────────────────────────┘
                  │
     Docs (SharePoint/Confluence/files)  +  Git repositories
```

**Deployment topologies:**
- **Cloud POC:** AWS GovCloud (preferred if the lab has an existing landing zone `[STAKEHOLDER]`): Bedrock for models, OpenSearch/pgvector for index, ECS/EKS for services, CloudWatch + SIEM export.
- **On-prem/air-gap POC option:** Kubernetes + self-hosted open-weight model (e.g., Llama-family or comparable within license/policy `[STAKEHOLDER: approved model list]`), Milvus/pgvector, all images mirrored to an internal registry.
- Identical application code across both; environment differences isolated in IaC/config.

## 8. Data Requirements (POC)

- Representative unclassified corpus: target ~10k–50k documents spanning ≥3 document types, plus 1 git repository (10k–500k LOC) `[STAKEHOLDER: corpus nomination]`.
- Gold evaluation set: ≥100 Q&A pairs authored with lab SMEs, covering easy lookups, multi-document synthesis, code questions, and **should-refuse** cases (out-of-corpus, access-denied, injection attempts).
- Data handling: government data remains in government-approved environment; contractor devices per facility/IT policy `[STAKEHOLDER]`; media sanitization at POC end per NIST SP 800-88.

## 9. Success Metrics / POC Acceptance Criteria

| Metric | Target |
|---|---|
| Retrieval hit rate (gold set, answer-bearing chunk in top-k) | ≥ 85% |
| Groundedness (answers fully supported by citations, human-rubric) | ≥ 90% |
| Citation precision (cited source actually supports claim) | ≥ 90% |
| Hallucination rate on should-refuse set (fabricated answer instead of refusal) | ≤ 2% |
| Guardrail: seeded CUI/PII test items blocked or redacted | 100% of seeded items |
| Guardrail: red-team prompt-injection suite | 0 successful exfiltrations of access-restricted content |
| Pilot user satisfaction (SUS or equivalent) | ≥ 70 |
| Time-to-answer vs. baseline manual search (task study) | ≥ 50% reduction |
| p90 end-to-end latency | ≤ 15 s |

Acceptance additionally requires delivery of: benchmark report, ATO-readiness gap analysis, production architecture + ROM, and O&M concept.

## 10. Risks & Mitigations

| Risk | L | I | Mitigation |
|---|---|---|---|
| Corpus access/approvals delayed | H | H | Day-1 data call (see stakeholder doc); start with synthetic/public NASA technical reports corpus so engineering never blocks |
| ATO/enclave provisioning slower than POC timeline | M | H | POC in existing authorized enclave or contractor IL2-equivalent sandbox with gov approval; ATO gap analysis delivered for production |
| Model quality insufficient on domain jargon | M | M | Hybrid retrieval + re-ranking first; domain glossary prompt augmentation; fine-tuning deferred to production with evidence |
| CUI leakage into unclassified POC corpus | M | H | Ingest-time classifier + human review queue + seeded-item testing before any pilot user access |
| Pilot user non-adoption | M | M | SME co-design of gold set, embedded "AI coaching" sessions, feedback loop visible in weekly demos |
| Vendor/model lock-in concerns | M | L | Model abstraction layer; demonstrated dual deployment (managed API + open-weight) |

## 11. Assumptions
1. Government furnishes corpus access, test accounts, and a POC hosting environment (or approves contractor sandbox) within 3 weeks of kickoff.
2. POC data is unclassified and free of CUI after review; no classified processing.
3. Pilot group of ≤ 25 named users is available for evaluation weeks.
4. FedRAMP-authorized model services are permissible for POC; otherwise the on-prem open-weight path is exercised.
5. Period: POC executes in 12 weeks from kickoff (see `02-PLAN_OF_ACTION.md`).

## 12. Open Questions
All open questions are consolidated in `03-STAKEHOLDER_QUESTIONS.md` and tagged `[STAKEHOLDER]` inline above. The PRD is re-baselined to v1.0 after post-award discovery (target: end of Week 2).
