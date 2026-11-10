# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**Strata** is a workspace that connects work with evidence for software projects: each feature has one profile that gathers requirements, work items, commits/PRs, test results and decisions, updated from GitHub and CI. The MVP serves software projects only.

The repo currently contains documentation only. There is no application code yet, so there are no build, lint or test commands. `src/`, `compose.yaml` and `scripts/` are planned (README section 7.1). The only runnable artifact is the static HTML prototype: open `docs/design/html/index.html` in a browser (no build step).

## Canonical documents

| Content | File |
|---|---|
| Overview and diagrams | [README.md](README.md) |
| Product requirements (PRD) | [docs/product/PRD_Strata_MVP.md](docs/product/PRD_Strata_MVP.md) |
| Plan and phases | [docs/product/PLAN_Strata.md](docs/product/PLAN_Strata.md) |
| UI/UX principles, colors, fonts | [docs/design/Strata_UI_UX_Guidelines.md](docs/design/Strata_UI_UX_Guidelines.md) |
| Current UI prototype (Figma exports) | [docs/design/Strata_UI_Prototype.md](docs/design/Strata_UI_Prototype.md), images in `docs/design/prototype/`, HTML version in `docs/design/html/`, source: [Figma file](https://www.figma.com/design/C7cT7HCgPXUpKqZZC5yYPC/Strata) |
| System architecture | [docs/background/system-architecture.md](docs/background/system-architecture.md) |
| Backend architecture decision | [docs/adr/ADR-04-backend-architecture.md](docs/adr/ADR-04-backend-architecture.md); ADR-01 to ADR-03 (item model, tenant isolation, stack) are in PRD section 9 |
| API contract (draft) | [docs/api/openapi.yaml](docs/api/openapi.yaml) |
| Planned repo, backend and frontend layout | README section 7 (7.2 backend, 7.3 frontend) |

When sources conflict, the priority order is: PRD, then the UI/UX guidelines, then the README.

## Planned architecture (big picture)

These are decided in the docs. Keep new docs and future code consistent with them.

- **Stack:** ASP.NET 9+ backend, Angular 19+ frontend (standalone components), PostgreSQL with RLS by tenant, EF Core. API contracts are shared through OpenAPI (README AD10, PRD ADR-03).
- **Backend = modular monolith** (ADR-04): one process with a single entry point (`Host/Strata.Api/Program.cs`), Minimal API only (no MVC controllers), and background jobs run as hosted services in the same process (no separate worker).
- **One class library per module** under `Modules/`. Each has five folders. Dependencies point inward: `Domain` → `Interfaces` → `Common` → `Infrastructure` / `Features`. `Features` never depends on `Infrastructure`. Only `Interfaces` is `public`, and architecture tests are meant to enforce this. Each use case is a vertical slice in `Features/<UseCase>/` (command/query, validator, handler, response, endpoint). Cross-module communication goes through `Interfaces` plus outbox integration events.
- **Frontend mirrors the backend:** `modules/<capability>/` with features inside it, plus app-wide `shared/`, `layout/` and `config/`. API models (`*.api.model.ts`, matching OpenAPI) are kept separate from UI DTOs (`*.dto.model.ts`).
- **Data invariants:** snapshots, events and `gate_run`s are immutable (BR03, BR06, AC-F6-05). The gate evaluates only snapshots. Ingest is idempotent by `external_ref`. Objects in another workspace return `404`. No endpoint returns source code or diffs (BR10).

## Working conventions

- **Document language:** English. Technical terms and codes (`KEY-n`, `snapshot`, `gate_run`) stay in English.
- **Interface language:** English by default, with a switch to Vietnamese. Labels in wireframes and mockups are written in English first.
- **Locked UI/UX decisions** (2026-11-03): open with the role-based Home page; mobile is read-only; keep the earth-tone palette and typography in the UI/UX document. See section 10 of that document.
- **Diagrams:** prefer SVG files in `assets/`, embedded with `![...](./assets/...)`. Do not add new Mermaid diagrams for mind maps or sitemaps.
- **Interface design:** before proposing colors, fonts, layouts or components, read [Strata_UI_UX_Guidelines.md](docs/design/Strata_UI_UX_Guidelines.md) and use the `strata-ui-design` skill.
- **Colors:** use only the tokens in table 2.3 of the UI/UX document. Do not add new colors without approval.
- **Metaphor:** geological layers for color; raw stone (source data) and crystal (normalized evidence) for symbols; gemstones are idea icons only (section 5.1 of the UI/UX document).
- **Contrast:** every text–background pair must meet WCAG AA before sign-off.
- **Privacy:** do not propose interfaces that rank or monitor individuals (README section 2.3.4, BR11; PRD section 7).
- **Source code is not stored** in Strata; BA/QA do not see diffs (README section 2.3.4, BR10; PRD section 7).

## Notes when editing files

- README.md uses CRLF line endings. When editing with scripts, keep CRLF.
- Do not commit or push unless asked.
- Do not delete or rename PRD codes (F1–F10, AC-Fx-xx, US, BR), because other documents reference them. The same applies to screen codes (P02, P10…), ADR/AD numbers and open-question codes (UX-Qn).
- The HTML prototype (`docs/design/html/`) takes its tokens from `styles.css` (CSS custom properties, light and dark). Keep them in sync with table 2.3 of the UI/UX document. Below 768 px it switches to the read-only mobile layout, which hides `data-edit` elements.
- When Figma screens change, re-export them at 1× PNG with the same file names into `docs/design/prototype/`.
