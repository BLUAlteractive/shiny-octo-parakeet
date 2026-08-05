# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repository is

A bid and delivery planning package for a 12-week proof of concept: an LLM-based knowledge assistant (RAG over research documentation + code repositories, with classification/redaction guardrails) targeting a federal research lab (e.g., NASA Ames) via GSA Polaris or 8(a) STARS III. It is currently **documentation only** — there is no build system, no tests, and no application code yet.

## Structure

The four docs in `docs/` are numbered in reading/lifecycle order and cross-reference each other by filename. A change to one usually ripples into the others — keep them consistent:

- `docs/01-PRD.md` — product requirements (the *what*). Defines requirement IDs, targets, and architecture.
- `docs/02-PLAN_OF_ACTION.md` — phased schedule (the *how/when*): Phase 0 capture/bid → 12-week POC (Phases 1–4, gated) → production (Phase 5) → O&M (Phase 6). References PRD sections (e.g., "PRD §9").
- `docs/03-STAKEHOLDER_QUESTIONS.md` — 38 post-award discovery questions grouped by stakeholder (A–F). Each group lists which PRD items its answers update.
- `docs/04-BID_PROPOSAL.md` — task-order proposal template in the standard four-volume structure (Technical / Management / Past Performance / Price) with CLIN pricing table.

The README's "Status & next steps" says the POC reference implementation (RAG over public NASA NTRS reports + an open-source repo) will live under `poc/` when built — it does not exist yet.

## Key conventions

- **`[STAKEHOLDER]` tags** mark items in the PRD that can only be resolved by post-award discovery. Every such tag must correspond to a question in `03-STAKEHOLDER_QUESTIONS.md`, and vice versa (the questionnaire's "Updates PRD" lines map answers back to PRD sections). When adding or resolving an open item, update both files. The PRD is v0.1 DRAFT; it re-baselines to v1.0 after discovery (end of Week 2 post-award).
- **Bracketed `[...]` fields** in `04-BID_PROPOSAL.md` are placeholders for real offeror data (UEI/CAGE, key personnel, past performance, rates). Never fill these with invented data — the doc itself warns "Do not fabricate," and this is a federal proposal where fabricated past performance is a serious problem. Leave placeholders bracketed.
- **Requirement IDs** in the PRD: `FR-n` (functional) and `NFR-n` (non-functional), with POC priority letters **M** (must), **S** (should), **P** (production-phase). Other docs reference these IDs and PRD section numbers (§) — renumbering requires updating references in `02` and `03`.
- **Numbers must agree across docs.** The POC acceptance metrics (PRD §9), the proposal's acceptance criteria table (04 §4), the schedule (02 vs. 04 §5), and the team/FTE table (02 vs. 04 §6.2) are duplicated intentionally; a change in one place must be mirrored in the others.
- The RFQ always wins: proposal structure follows typical Polaris/STARS III conventions but must be re-mapped to the actual RFQ instructions when it drops. Preserve the notes saying so when editing `04`.

## Working in this repo

- There are no build, lint, or test commands. "Verification" here means checking cross-document consistency (tags, IDs, metrics, schedule, FTEs) and Markdown table integrity.
- The default branch (`master`) has no commits; all work to date lives on feature branches. Develop on your designated branch and push there.
- If application code is added, put it under `poc/` per the README, and note that the POC has hard constraints worth respecting from day one: no data leaves the authorization boundary, retrieved content treated as data not instructions, security trimming enforced in the retrieval layer (not prompts), and full audit logging.
