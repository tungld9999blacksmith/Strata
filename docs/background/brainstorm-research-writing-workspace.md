# Brainstorm: a Strata workspace for researchers and paper writers

> **Status:** brainstorm, 2026-11-08. Ideas only, not requirements. Nothing here changes the MVP scope in the [PRD](../product/PRD_Strata_MVP.md) (software only). This document expands the intentions already recorded for **Phase 5 — Research projects and scientific paper writing** in [PLAN_Strata.md](../product/PLAN_Strata.md) section 5.4 and the backlog items RSC-01 to RSC-04 in PRD Appendix B.
>
> Facts and figures are taken from [research-landscape-report.md](research-landscape-report.md) and keep that report's evidence warnings. Everything else is **inference or idea**, untested with real users. Idea codes in this document use the prefix `RW-` (research writing) and open questions use `RW-Q`, so they do not collide with existing PRD codes.

---

## 1. One-line idea

**Every paper gets one profile, and every claim in it can be traced to the evidence behind it.**

The software MVP asks "is this feature ready to be marked complete?" and answers with snapshots of commits, PRs and test results. The research workspace asks the same kind of question about a manuscript: **"is this paper ready to submit, and can every claim in it be checked and reproduced?"**, and answers with snapshots of analysis runs, datasets, figures and verified citations.

---

## 2. Who it is for

| Persona | Main job | What hurts today (from the landscape report, or inferred) |
|---|---|---|
| **Doctoral / master's student** | Turn experiments into a thesis and papers on a program timeline | Scattered files, losing which script made which figure, supervisor time is scarce, publication requirements tied to graduation (VN context, weak evidence) |
| **Supervisor / PI** | Guide several students and projects, write grants, review drafts | Needs status without micromanaging; administrative burden (~42% of US PI research time, FDP survey, US only) |
| **Co-author** | Contribute sections, analyses or data; approve the final version | Does not know which version is current; contributions not recorded (CRediT roles) |
| **Lab data manager / RSE** | Keep data, code and environments reusable | Notebooks that do not rerun (~4% reproduce, Pimentel et al. 2019); data "available on request" that is not |
| **Peer reviewer** (occasional, external) | Review a manuscript under strict confidentiality | Cannot check claims against data; must not upload manuscripts to AI tools (publisher policies) |
| **Independent researcher / small team** | Same as above with no institutional tools | Relies on free general tools (~70% rely on free tools, Wiley 2025, publisher-funded) |

Out of scope for this brainstorm: research administrators (CRIS, grants offices) and journal editorial systems. They are integration targets, not users.

> **Assumption:** "viết báo" here means writing scientific papers (journal articles, conference papers, theses). Journalism is not covered, although the claim–source ledger (section 5.1) could transfer to fact-checking later.

---

## 3. Mapping from the software MVP

The research workspace should reuse the Strata core (item, link, artifact, snapshot, event, gate) rather than build a second product. The table shows how each MVP concept changes meaning.

| Software MVP (PRD) | Research workspace | Notes |
|---|---|---|
| Project (`kind = software`) | Project (`kind = research`) | `kind` column already exists (PLAN section 6) |
| Feature profile (F5) | **Paper profile** (one manuscript) and **Study profile** (one study that may feed several papers) | Paper is the main navigation unit, like the feature |
| Requirement + acceptance criterion (`AC-03`) | **Claim** (`C-12`): one statement in the manuscript that must be supported | Stable ID, versioned, can become `stale` |
| Test case | **Evidence check**: the rule that links a claim to a result (figure, table, statistic, citation) | |
| CI run / JUnit result | **Analysis run**: script + commit SHA + environment hash + dataset version → outputs | Same snapshot idea: immutable identifiers |
| Commit / PR | Commit to the analysis repo or the manuscript repo (Overleaf Git, GitHub) | Existing GitHub adapter can be reused directly |
| Gate "feature ready" (F8) | **Gate "ready to submit"** and per-round gates ("response ready") | Same `pass / fail / needs_review`, immutable `gate_run` |
| `stale` on AC when requirement changes (F9) | `stale` on claim when its data, run or cited source changes (including a retraction) | Stale propagation is the research killer feature |
| Bug | **Issue**: reviewer comment, co-author comment, detected error | |
| Sprint | **Revision round** (R0 draft, R1, R2…) | Supports the leaning "iteration = gate cycle" (brainstorm-summary section 8) |
| Roles PO/PM/BA/QA/Dev | Roles Author, Corresponding author, Supervisor/PI, Co-author, Data steward, Reviewer (guest) | Many-to-many roles, as in F1 |
| BR10: no source code shown | Strata stores **structure and evidence metadata**, not the full manuscript or data (see RW-Q1) | Keeps the "linking layer" position |

---

## 4. Lifecycles

### 4.1 Study lifecycle (already proposed in PLAN 5.4)

```
proposed → approved → running → analyzing → written → submitted
```

Added ideas:
- `approved` can require an **ethics gate** (IRB/ethics committee decision attached as an artifact) and optionally a **preregistration snapshot** (OSF registration ID, timestamp).
- A study can end as `abandoned` or `null result` with a **required reason**. These are first-class outcomes, not deletions (brainstorm-summary section 2.2: failures are valuable data).

### 4.2 Paper lifecycle

```
idea → outlining → drafting → internal review → ready to submit ─┐
                                                                  ▼
           published ← accepted ← under review ⇄ revision (R1, R2, …)
               │                        │
               ▼                        ▼
       post-publication          rejected → retarget venue (back to drafting)
     (correction, erratum,
      reproduction, reuse)
```

- Each **revision round** is an iteration with its own snapshot set and its own gate ("response ready").
- **Rejected → retarget** keeps the full history: same paper profile, new venue, new checklist.
- **Post-publication** stays open: a retraction of a cited paper or an error found later reopens the affected claims.

---

## 5. Big ideas

### 5.1 RW-01 Claim ledger

A list of the paper's claims, each with:
- stable ID (`C-12`), text anchor in the manuscript (LaTeX label, comment marker or heading path),
- type: `finding` (from own data), `background` (from literature), `method`, `limitation`,
- **evidence links**: `supported_by` figure/table/statistic/run, `cites` source, `contradicted_by` source,
- status: `unsupported` · `supported` · `needs_review` · `stale`,
- confirmatory vs **exploratory** label, tied to the preregistration (if any).

This is the research equivalent of the AC list. It turns "I think the paper is consistent" into something a gate can check.

### 5.2 RW-02 Figure and number provenance

Every figure, table and in-text statistic points to the analysis run that produced it:

```
Hypothesis H2 → Study S1 → Dataset D3@v2 (DOI) → Analysis run AR-41
  (commit a1b2c3, env sha256:…, params) → Figure 3b → Claim C-12 → Paper P-01 §4.2
```

- Runs come in automatically: Git commits, a small CLI/hook (`strata run record`) or later MLflow/W&B (Phase 6).
- A figure whose run is older than the latest data version is flagged `stale`.
- "Rerun recipe" button: shows commit, environment and data version needed to reproduce (Strata does not run code).

### 5.3 RW-03 Citation verification

For each reference in the bibliography (Zotero / BibTeX):
- **resolves**: DOI exists, metadata matches (title, authors, year) via Crossref/OpenAlex;
- **not retracted**: check against retraction data (Crossref / Retraction Watch);
- **link capture**: web references archived at citation time (reference rot affects about one in five articles, Klein et al. 2014);
- **supports the claim?** optional, human-confirmed: the author pastes or highlights the source passage; AI may propose a passage but never marks it verified alone (a real link ≠ a supporting link, landscape report).

Output: a citation health panel, with no "score" for the author, only issues to fix.

### 5.4 RW-04 Submission readiness gate

The research equivalent of the feature-ready gate. Rules as data (versioned), for example:

| Rule | Example condition |
|---|---|
| Claims supported | every `finding` claim has ≥ 1 `supported_by` evidence in `supported` status |
| No stale evidence | no claim or figure is `stale` |
| Citations healthy | 0 unresolved DOIs, 0 retracted sources cited without a note |
| Venue checklist complete | all required items of the venue template are answered (e.g. NeurIPS checklist, SIGSOFT standard) |
| AI use disclosed | AI disclosure log reviewed by the corresponding author |
| Data/code availability | statement present and each promised artifact has a repository identifier (DOI, commit) |
| Co-author approval | every author approved snapshot `P-01@r3` (not "the latest draft") |

Result `pass / fail / needs_review`, stored as an immutable `gate_run` with the exact snapshots evaluated. The gate never decides scientific quality; it checks completeness and traceability (Goodhart warning, brainstorm-summary section 7.5).

### 5.5 RW-05 Review round tracker

- Import reviewer comments (paste or upload decision letter); split into items `RV-2.3` (reviewer 2, point 3).
- Each comment links to the claims, figures and sections it affects, and to the change that answers it.
- **Response letter draft** generated from the links: comment → response → "changed in §4.2, Figure 3b updated (run AR-57)".
- Gate "response ready": every comment has a response and a resolution type (`changed`, `clarified`, `declined with reason`).
- History of all rounds stays in the paper profile; it explains *why* the paper looks the way it does.

### 5.6 RW-06 Negative results and decision log

- Abandoned studies, rejected hypotheses, failed analyses and **deviations from the preregistration** are recorded with a reason, date and decider role.
- They appear in the study profile timeline and can be exported as a supplementary "analysis history" or a deviations table, which many journals now ask for.

### 5.7 RW-07 Venue templates and checklists

- Templates per venue or standard: NeurIPS paper checklist, ACM SIGSOFT Empirical Standards, CONSORT/PRISMA-style lists, data management plan sections.
- Items can be answered in parts and linked to evidence ("error bars → Figure 3b, run AR-41").
- Helps students most: templates carry tacit knowledge (landscape report, implications section).

### 5.8 RW-08 Supervisor view (low intervention)

- Shows **project state**, not people's activity: milestones, gates passed or failing, open blockers, stale claims, "needs your review" items.
- The student chooses what to share (ideas and drafts are private by default, SPC-01).
- No hours, no activity heat maps, no comparison between students (BR11, README section 2.3.4). The supervisor relationship is the biggest factor in student well-being, so the tool must not become a surveillance channel.

### 5.9 RW-09 Literature map linked to claims

- Not another discovery tool (Elicit, ResearchRabbit already exist). Instead: which **sources support which claims**, which claims rest on a single source, which cited sources contradict each other.
- Import from Zotero collections; keep reading notes as artifacts linked to claims.

### 5.10 RW-10 AI assistant with verifiability first

Following the agent principles (brainstorm-summary section 11: the agent proposes, the gate decides; levels 0–1 only at first):

| Task | Agent does | Person does |
|---|---|---|
| Claim extraction | Proposes a claim list from a draft section | Accepts, merges, edits IDs |
| Evidence matching | Suggests which figure/run supports a claim, with the reason | Confirms the link |
| Citation passage | Proposes the passage in the source that supports a claim, with a quote anchor | Confirms after reading |
| Response letter | Drafts responses from linked changes | Rewrites in own voice |
| Consistency check | Flags numbers in text that differ from the run output | Fixes or explains |

Guardrails specific to research:
- **AI use log** per paper (model, version, task, date), exportable for the journal's AI disclosure (COPE, Elsevier policies).
- **Reviewer mode never sends the manuscript to an external model** (publisher confidentiality rules).
- Unpublished data classified `unpublished` is never sent to external models without an explicit policy; local model option.
- AI never writes text into the manuscript directly; it writes drafts into a draft area.

### 5.11 RW-11 Export and no lock-in

- Export the paper profile as a **reproducibility package**: claim ledger, provenance table, run recipes, citation report, review history (JSON + human-readable PDF/Markdown).
- Push datasets and code to Zenodo/OSF with DOIs; link back.
- Import and export open formats (BibTeX, CSL JSON, RO-Crate as a candidate) because ELNs and reference managers already have high switching costs.

### 5.12 RW-12 Vietnamese context (untested)

- Vietnamese and English interface (already a Strata convention); Vietnamese-language sources in citation checks.
- Templates for Vietnamese thesis milestones and domestic journal requirements, once interviews confirm them.
- Import from domestic indexes (ACI, V-CitationGate) as an idea only; demand is unverified.

---

## 6. Data model sketch (on the existing core)

Item types for `kind = research` (stored with common columns + `attrs JSONB`, as in ADR-01):

| Item type | Key `attrs` |
|---|---|
| `question`, `hypothesis` | text, confirmatory/exploratory, preregistration ref |
| `study` | design, ethics approval ref, status, outcome reason |
| `dataset` | version, DOI/repository ref, classification (`public / internal / unpublished / sensitive`) |
| `analysis_run` | commit SHA, environment hash, params, input dataset versions, outputs |
| `figure`, `table`, `statistic` | label in manuscript, produced_by run, value hash |
| `claim` | text anchor, type, status, confirmatory flag |
| `paper` | venue, round, corresponding author, manuscript repo ref |
| `source` | DOI, CSL metadata, retraction status, archived URL |
| `review_comment` | round, reviewer number, point, resolution type |

Link types to add: `supports`, `contradicts`, `cites`, `produced_by`, `derived_from`, `addresses` (change → review comment), `deviates_from` (analysis → preregistration).

Snapshots (immutable identifiers): manuscript commit SHA, analysis run ID + commit, dataset DOI + version, source DOI + retrieval date + archive URL, preregistration ID + timestamp. Ingest stays idempotent by `external_ref`, events stay append-only, gates evaluate snapshots only, all as in the MVP invariants.

---

## 7. Integrations (sources, not replacements)

| Source | What comes in | Priority idea |
|---|---|---|
| GitHub / Git (analysis code, LaTeX) | commits, tags, run records | First: adapter already exists in the MVP |
| Overleaf (Git sync) | manuscript snapshots, labels, `\cite` keys | First |
| Zotero (API) / BibTeX | references, collections, notes | First |
| Crossref, OpenAlex | DOI metadata, retraction notices | First (citation check) |
| ORCID | author identity, CRediT roles | Second |
| OSF | preregistrations, project files | Second |
| Zenodo, Figshare, Dryad | dataset/code DOIs | Second |
| Jupyter, Quarto, R | run records through a small CLI or hook | Second |
| MLflow, W&B, DVC | runs, metrics, data versions | Phase 6 (ML-02) |
| Editorial Manager, ScholarOne | none (no open APIs assumed); manual decision letter import | Manual |

Principle from the MVP: if most evidence does not arrive automatically, the product repeats the ELN failure ("nobody records anything"). The first slice must live on sources that already exist in the researcher's workflow: Git, Overleaf, Zotero.

---

## 8. Screen ideas

Screen codes for this area are not assigned yet (they would be added to the UI prototype document when the phase opens). Working names:

| Working name | Purpose | Reuses from the MVP |
|---|---|---|
| Research Home | Role-based: "my papers", "needs my review", stale claims, upcoming deadlines | Role-based Home (locked UI decision) |
| Paper profile | Timeline, claim ledger, figures, citations, rounds, gate status | Feature profile layout |
| Claim detail | Claim text, evidence chain, history, status | AC detail + traceability view |
| Provenance view | Chain hypothesis → run → figure → claim, drawn left to right | Traceability chain |
| Citation health | Unresolved, retracted, rotting, unverified passages | Gate check list |
| Review round | Comments, linked changes, response draft, round gate | Bug list + gate |
| Submission gate | Rules, results, evaluated snapshots, approvals | Gate run view |

Visual language follows the [UI/UX guidelines](../design/Strata_UI_UX_Guidelines.md): existing earth-tone tokens only, no new colors; **raw stone** for source data (datasets, raw runs, imported references) and **crystal** for normalized evidence (verified claim links, passed checks). Mobile stays read-only: a supervisor can read status and comments on a phone but not approve gates.

---

## 9. Narrowest useful slice (proposal for when Phase 5 opens)

Following the MVP rule "start where data arrives automatically":

1. `research` kind with `paper`, `claim`, `figure`, `source`, `analysis_run` item types.
2. GitHub/Overleaf Git adapter for manuscript + analysis repo (reuse D1–D4).
3. Zotero/BibTeX import + Crossref DOI and retraction check (RW-03 without AI).
4. Claim ledger with manual linking (RW-01) and stale propagation from runs and sources.
5. Submission readiness gate with 4 fixed rules: claims supported, no stale, citations healthy, co-author approval (RW-04).

Not in the first slice: review round tracker, AI assistant, venue templates beyond one, supervisor view, literature map, Vietnamese indexes.

Exit signal (to be measured in one partner group): time to assemble the "evidence for the manuscript" before submission goes down (before/after), and authors keep the claim ledger up to date without being reminded. This matches the Phase 5 exit criteria in PLAN 5.4.

---

## 10. Risks

| Risk | Why it matters | Mitigation idea |
|---|---|---|
| Record-keeping burden | ELNs failed because nobody records | Automatic sources first; claim extraction suggested, not typed |
| Researchers do not think in "claims" | The core idea may feel foreign | Start from figures and citations (concrete), let claims emerge; test in interviews |
| LaTeX vs Word split | Overleaf/Git is easy; Word/Google Docs has no clean snapshot | Start with LaTeX/Markdown users; Word via exported versions later (RW-Q2) |
| Gate turns into box-ticking | Passing the gate ≠ good science | Gate checks completeness only; human approval stays required |
| Supervisor view becomes surveillance | Harms the most sensitive relationship in research | Share-by-choice, project state only, no activity metrics (BR11) |
| AI hallucinated citations or overstated summaries | Documented risk (18–91% fabricated citation rates across models and studies) | AI never verifies alone; passage anchors; human confirmation recorded |
| Confidentiality of unpublished work | Scooping fears, reviewer rules | Private by default, data classification, no external models in reviewer mode |
| Competing with free general tools | Most researchers use free tools | Free student/individual tier idea; position as the linking layer, not a writing tool |
| Scope creep into ELN, reference manager, writing editor | Each is a full product category | Explicit non-goals (section 11) |

---

## 11. Non-goals (proposed)

- Not a writing editor (no replacement for Overleaf, Word, Google Docs).
- Not a reference manager or literature discovery engine (Zotero, Elicit stay).
- Not an ELN for wet-lab protocols.
- Not an experiment tracker (MLflow/W&B stay; Strata links to them).
- No author scoring, productivity rankings or "publication pressure" dashboards.
- Strata does not run analysis code; it records how to rerun it.

---

## 12. Open questions

| Code | Question | Why it matters |
|---|---|---|
| RW-Q1 | Does Strata store manuscript text, or only structure (labels, claim anchors, cite keys) parsed from the user's repository? | Mirrors BR10 (no source code); affects privacy, search and AI features |
| RW-Q2 | How to support Word / Google Docs authors without a Git history? | Large share of fields, especially outside CS and physics |
| RW-Q3 | Is the main unit the **paper** or the **study**? One study → many papers; one paper → many studies | Navigation and Home design |
| RW-Q4 | Who may approve the submission gate: corresponding author only, or all co-authors? | Gate permissions and CRediT mapping |
| RW-Q5 | Should reviewers (external guests) ever get access, e.g. to a read-only provenance view of an anonymized package? | Double-blind review rules, tenant isolation |
| RW-Q6 | First target group: CS/ML labs (Git-native) or a broader field? | Decides which adapters come first |
| RW-Q7 | Is there real demand for Vietnamese-specific templates and indexes? | RW-12 is untested |
| RW-Q8 | Should claim support from literature be a separate gate rule or only an advisory panel? | Risk of false precision with AI-proposed passages |

---

## 13. Interview prompts for Phase 0 / Phase 5 entry

To confirm or kill the ideas above (PLAN requires ≥ 8 research PM/lab lead interviews before Phase 5):

1. Walk me through the last paper you submitted: where did the figures come from, and how did you check they were current?
2. When a reviewer asked for a change, how did you find every place in the paper it affected?
3. Have you ever cited something and later found it was wrong, retracted or a dead link? What happened?
4. Which records do you keep that nobody asks for, and which records do people ask for that you do not have?
5. (Supervisors) How do you know a student is stuck? What would you never want a tool to show you about them?
6. Do you write in LaTeX, Word or something else? Where do your co-authors write?
7. What AI tools do you use in writing today, and how do you check their output?
8. If a tool told you "claim C-12 is not supported by any result", would that help or annoy you?

---

## 14. Relationship to existing documents

| Document | Relationship |
|---|---|
| [PLAN_Strata.md](../product/PLAN_Strata.md) section 5.4 | This brainstorm details Phase 5; entry conditions there still apply |
| [PRD_Strata_MVP.md](../product/PRD_Strata_MVP.md) Appendix B | RW-01/02/04 detail RSC-02; RW-03/11 detail RSC-03; RW-05/07 detail RSC-04; section 6 details RSC-01 |
| [brainstorm-summary.md](brainstorm-summary.md) | Reuses the core concepts (section 4), gates (section 7), agent principles (section 11) |
| [research-landscape-report.md](research-landscape-report.md) | Source of facts and evidence warnings used here |
| [Strata_UI_UX_Guidelines.md](../design/Strata_UI_UX_Guidelines.md) | Visual rules for any screen idea in section 8 |

If ideas from this document are accepted, they should be moved into the Plan and the PRD backlog by their owners; this file stays as the brainstorm record.
