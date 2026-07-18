# AI Modernization POC — Federal Research Lab Bid Package

Bid and delivery planning package for an LLM-based knowledge assistant (RAG over research documentation + code repositories, with classification/redaction guardrails) targeting a federal research lab (e.g., NASA Ames, Moffett Field) via GSA Polaris (small business) or 8(a) STARS III.

## Contents

| Doc | Purpose |
|---|---|
| [docs/01-PRD.md](docs/01-PRD.md) | Product requirements for the 12-week POC (and production targets). Items tagged `[STAKEHOLDER]` are resolved post-award. |
| [docs/02-PLAN_OF_ACTION.md](docs/02-PLAN_OF_ACTION.md) | Phased plan: capture/bid → 12-week POC (week-by-week) → production buildout → O&M years 1–3, with gates, team, and risks. |
| [docs/03-STAKEHOLDER_QUESTIONS.md](docs/03-STAKEHOLDER_QUESTIONS.md) | Post-award discovery questionnaire (38 questions by stakeholder group) used to re-baseline the PRD to v1.0. |
| [docs/04-BID_PROPOSAL.md](docs/04-BID_PROPOSAL.md) | Task-order proposal template (Technical / Management / Past Performance / Price volumes) with CLIN structure. Bracketed fields require real offeror data. |

## Status & next steps

1. **Fill in offeror facts** in `04-BID_PROPOSAL.md`: UEI/CAGE, socioeconomic certifications, key personnel, real past performance, vehicle rates. Do not submit with placeholders.
2. **Verify vehicle eligibility** (Polaris pool membership or 8(a) + STARS III) — or line up a prime to team with.
3. **Build the pre-award demo** (Plan Phase 0.5): the POC reference implementation over public NASA NTRS reports + an open-source repo lives (or will live) in this repo under `poc/`.
4. When the actual RFQ drops, **re-map the proposal to its instructions** — the RFQ's volume/format requirements always win.
