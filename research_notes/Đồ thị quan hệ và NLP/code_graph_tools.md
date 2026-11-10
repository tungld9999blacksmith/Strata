# Open-source tools for source-code relationship graphs (landscape as of Nov 2026)

Scope: tools that build a graph of symbols, files, modules and dependencies from a codebase. Research done 2026-11-08 with a small search budget (shared with the other notes in this folder). Items marked "[background, unverified this session]" come from prior knowledge and were not re-confirmed with a live source.

## Which tools build a code knowledge graph?

### Takeaway
In 2026 most new tools combine tree-sitter parsing with a SQLite store and expose queries to AI agents over MCP. Codebase-Memory has the most documented design (arXiv paper), the TypeScript CodeGraph has the largest community but is pre-1.0, and the Rust tools (sunerpy CodeGraph, CodeWiki) lean toward local, deterministic indexing. Several sources are third-party blogs or directories, so language counts and maturity should be checked on each repository.

### Cited Findings
- **Codebase-Memory**: open source, parses 66 languages, stores the graph in SQLite, exposes 14 query tools over MCP, ships as a single statically linked C binary (arXiv, March 2026) — [arXiv 2603.27277](https://arxiv.org/abs/2603.27277)
- **CodeGraph (sunerpy, Rust, MIT)**: tree-sitter + SQLite FTS5, CLI and MCP server, deterministic with no LLM in the loop — [ecosyste.ms](https://awesome.ecosyste.ms/projects/github.com%2Fsunerpy%2Fcodegraph-rust)
- **CodeGraph (TypeScript, MIT)**: about 47.4K GitHub stars as of June 2026 per one review; pre-1.0, single-maintainer dependence, 224 open issues — [Ry Walker](https://rywalker.com/research/codegraph)
- **Graphify (MIT)**: tree-sitter for code (local), also handles docs, PDFs and images — [Graphify blog](https://graphify.com/blog/tree-sitter-code-graph-for-ai-agents.md); [Emelia guide](https://emelia.io/es/hub/knowledge-graph-graphify-guide)
- **CodeWiki (Rust, MIT)**: local knowledge graph with MCP and CLI, 18 languages and 16 frameworks — [ecosyste.ms](https://awesome.ecosyste.ms/projects/github.com%2F0xsyncroot%2Fcodewiki)
- **codebase-graph (Phoenixrr2113, TypeScript, MIT)**: MCP server, public since April 2026, no releases yet — [codebase-graph](https://gh.mise.run.place/Phoenixrr2113/codebase-graph)

## Established tools [background, unverified this session]

| Tool | What it builds | Note |
|---|---|---|
| tree-sitter | Multi-language parser | Foundation for most tools above |
| SCIP indexers (Sourcegraph) | Standard symbol, definition and reference index | Indexers for C#, TypeScript and others; more precise than raw tree-sitter |
| Joern | Code Property Graph (AST + CFG + PDG) | Security and data-flow analysis |
| dependency-cruiser, Madge | JS/TS import graph | Fits the Angular frontend |
| Emerge | Dependency and metric visualization, many languages | |
| Roslyn API | .NET syntax and semantic model | Basis for custom .NET graphs |
| NetArchTest, ArchUnitNET | .NET architecture rules | The kind of architecture tests ADR-04 calls for |

## Inferences / Gaps
- No head-to-head benchmark of the MCP code-graph tools was found.
- **Strata constraint (BR10, no source code stored):** if a code graph enters the product, store only metadata (symbol names, file paths, module, dependency edges), never function bodies or diffs. The most useful and safest piece is a `file path → module` map that links commits/PRs to features (inference).
