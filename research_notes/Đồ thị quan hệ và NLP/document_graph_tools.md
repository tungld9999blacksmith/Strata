# Open-source tools for document relationship graphs (landscape as of Nov 2026)

Scope: tools that turn documents (requirements, specs, notes, issues) into a knowledge graph, and libraries that render such graphs in a web UI. Research done 2026-11-08 with a small search budget (4 web searches across all three notes in this folder). Items marked "[background, unverified this session]" come from prior knowledge and were not re-confirmed with a live source.

## Which tools extract a graph from documents?

### Takeaway
Two LLM-based extractors dominate: Microsoft GraphRAG (community detection plus summaries, expensive to index and to update) and LightRAG (lighter, incremental insert/delete, PostgreSQL backend). Graphiti adds time-aware (bi-temporal) edges, which matches Strata's immutable snapshots. Most comparison sources are vendor or review sites, so cost and quality claims need testing on Strata's own documents.

### Cited Findings
- **LightRAG** (MIT, Python): supports Neo4j, MongoDB, PostgreSQL and OpenSearch storage backends; documents can be inserted and deleted incrementally — [dev.co](https://dev.co/ai/frameworks/lightrag); [Particula](https://particula.tech/blog/lightrag-vs-graphrag)
- **Microsoft GraphRAG** (MIT): many LLM calls per document at index time; removing a document effectively requires a full re-index in the open-source release; recommended when community summaries are needed — [Particula](https://particula.tech/blog/lightrag-vs-graphrag); [CallSphere](https://callsphere.ai/blog/vw6g-microsoft-graphrag-knowledge-graph-2026)
- Named alternatives: LazyGraphRAG, Fast GraphRAG, **Graphiti** (open-source temporal knowledge graph for agents), **Cognee** — [AI Tools Atlas: GraphRAG vs LightRAG](https://aitoolsatlas.ai/compare/graphrag-vs-lightrag); [AI Tools Atlas: Cognee vs LightRAG](https://aitoolsatlas.ai/compare/cognee-vs-lightrag)
- One review source wrongly calls GraphRAG closed-source, which conflicts with its MIT license; treat review sites with caution — [aicoolies](https://aicoolies.com/comparisons/lightrag-vs-graphrag)
- **Graphify** (MIT) also processes docs and PDFs; code is parsed locally and only non-code content goes to a model, if one is configured — [Graphify blog](https://graphify.com/blog/tree-sitter-code-graph-for-ai-agents.md)

| Tool | Approach | Strength | Caveat |
|---|---|---|---|
| Microsoft GraphRAG | LLM entity/relation extraction, Leiden communities, community summaries | Answers global "what are the themes" questions | Costly indexing; poor incremental updates |
| LightRAG | Similar, lighter | Incremental; PostgreSQL backend | Quality depends on LLM and prompt |
| Graphiti (Zep) | Bi-temporal knowledge graph | Edges carry valid-from/valid-to | Oriented to agent memory |
| Cognee | Document → graph + vector pipeline | Easy to compose | Less mature |
| LlamaIndex PropertyGraphIndex, Neo4j LLM Graph Builder | Framework / app [background, unverified this session] | Fast prototyping | General-purpose |

## Which libraries render the graph in the UI?

### Takeaway
For an Angular frontend, Cytoscape.js is the safest default (layouts, filtering, styling). Sigma.js + Graphology suits very large graphs via WebGL. All entries in this section are [background, unverified this session].

- **Cytoscape.js**: many layouts (ELK, dagre extensions), strong styling and filtering; good fit for a feature-profile graph.
- **Sigma.js + Graphology**: WebGL rendering, tens of thousands of nodes.
- **AntV G6**, **vis-network**: alternatives with built-in interactions.
- **D3-force**: full customization at higher effort.
- **Gephi** (desktop): offline exploration only, not embeddable.

## Inferences / Gaps
- No independent benchmark of extraction quality across GraphRAG, LightRAG, Graphiti and Cognee was found.
- For Strata, explicit links (hyperlinks, `KEY-n`, "Fixes #34") should be the verified edges; LLM-extracted edges should be stored as suggestions with `confidence` and `source` until a person confirms them (inference).
- Starting on PostgreSQL (node/edge tables under tenant RLS, optionally Apache AGE, plus pgvector) avoids adding Neo4j to the stack (inference; Apache AGE [background, unverified this session]).
