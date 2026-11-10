# NLP techniques for NER, document relation graphs and triage (landscape as of Nov 2026)

Scope: techniques for (1) extracting entities, (2) building a relation graph from documents, and (3) triaging incoming items (issues, test failures, documents): classify, de-duplicate, prioritize, route. Research done 2026-11-08 with a small search budget (shared with the other notes in this folder). Items marked "[background, unverified this session]" come from prior knowledge and were not re-confirmed with a live source.

## 1. NER: extracting entities

### Takeaway
Use layers, from high precision to high recall: rules first, zero-shot GLiNER next, fine-tuned or LLM extraction last, and always finish with entity resolution.

### Cited Findings
- GLiNER is used as the upstream NER step in GLiNER + GLiREL pipelines; Superlinked's example uses `urchade/gliner_multi-v2.1` (multilingual) — [Superlinked docs](https://superlinked.com/docs/extract/relations.md)

### Technique ladder [background, unverified this session unless cited above]
1. **Rules and gazetteers**: regex for `KEY-n`, `#123`, commit SHAs, `AC-Fx-xx`, `BR10`, versions, error codes, API paths; spaCy `EntityRuler`. Near-perfect precision; most of Strata's value sits here.
2. **Zero-shot NER**: GLiNER / GLiNER2 with arbitrary labels (`component`, `requirement`, `api_endpoint`, `test_case`) and no training; the multilingual model covers Vietnamese.
3. **Fine-tuned models**: BERT token classification (spaCy, Flair, Hugging Face). For Vietnamese: PhoBERT, underthesea, VnCoreNLP.
4. **LLM with structured output**: JSON schema of entity types; most flexible, costly, less reproducible.
5. **Entity resolution / linking (required)**: merge "Auth service", "auth-svc", "AuthService" into one canonical node using string normalization, embedding similarity and human confirmation. Maps to the raw stone → crystal metaphor (source data → normalized evidence).

## 2. Building the relation graph

### Takeaway
Hybrid: explicit links are verified edges; ML-inferred edges carry `confidence` and `source` and show as suggestions until a person confirms them.

### Cited Findings
- **GLiREL**: zero-shot relation classification inspired by zero-shot NER; takes entities from an upstream component such as GLiNER; state of the art on FewRel and WikiZSL; NAACL 2025 long paper — [arXiv 2501.03172](https://arxiv.org/abs/2501.03172)
- **GLiNER-Relex** (preprint, May 2026): one encoder for joint NER and relation extraction; evaluated on CoNLL04, DocRED, FewRel, CrossRE; compared against GLiREL, GLiNER2 and GPT-5-mini (per a secondary review) — [arXiv 2605.10108](https://arxiv.org/abs/2605.10108); [Moonlight review](https://www.themoonlight.io/es/review/gliner-relex-a-unified-framework-for-joint-named-entity-recognition-and-relation-extraction)
- Two-step pipeline: GLiNER entities passed to `jackboyla/glirel-large-v0` for relation labels — [Superlinked docs](https://superlinked.com/docs/extract/relations.md)

| Technique | When to use |
|---|---|
| Explicit links (hyperlinks, "Fixes #34", "refs KEY-12", headings) | Always first; deterministic and verifiable |
| Co-occurrence (same sentence/paragraph) + PMI | Cheap baseline for weak "related" edges |
| Dependency-parse patterns (subject–verb–object) | Structured relations like "X depends on Y" |
| Zero-shot relation classification (GLiREL) | Arbitrary relation labels over GLiNER entities |
| Joint NER + RE (GLiNER-Relex) | One model for both; weight release not confirmed |
| LLM triple extraction (GraphRAG/LightRAG style) | High recall; constrain to a fixed relation schema |
| Community detection (Leiden/Louvain) + summaries | Topic clusters, overview questions |
| Temporal edges (Graphiti style) | Relations that change across snapshots |

## 3. Triage

### Takeaway
Triage = classify type, detect duplicates (embeddings + vector search), estimate priority, route to a module/team, and cluster recurring failures. Route only to teams or modules, never to individuals (BR11).

### Cited Findings
- Duplicate detection framed as binary duplicate/not-duplicate classification with BERT, evaluated on Eclipse issues, with an open-source prototype — [arXiv 2504.14797](https://arxiv.org/abs/2504.14797)
- A summary reports duplicates at 42% of reports in trackers such as Bugzilla (not verified against the original) — [NSF PAR](https://par.nsf.gov/biblio/10657369)
- Classic research recommends developers for new bugs from past assignments — [UBC Bug Triage](https://www.cs.ubc.ca/wiki/do/view/SPL/BugTriage?raw=on). This conflicts with Strata's BR11 and should not be adopted.
- Kilo Auto-Triage (commercial): duplicate check by vector similarity against previously triaged issues; classifies as bug, feature request, question or unclear — [Kilo docs](https://kilo.ai/docs/automate/auto-triage/overview)
- DevConf.IN 2026 talk: open-source system that analyzes GitHub issues, suggests root causes and fixes, detects duplicates, uses Gemini 2.0 Flash and runs in GitHub Actions (abstract only) — [DevConf.IN 2026](https://pretalx.devconf.info/devconf-in-2026/talk/FV3PRW/)

| Step | Technique [background, unverified this session unless cited above] |
|---|---|
| Type classification | SetFit (few-shot), zero-shot NLI, or LLM |
| Duplicate detection | Embeddings (bge-m3 multilingual, sentence-transformers) + pgvector, then a reranker / cross-encoder |
| Severity / priority | Classifier on text plus metadata (affected module, linked features) |
| Routing | To module/component via the code graph (`file path → module`) |
| Incident clustering | BERTopic, HDBSCAN on embeddings |
| CI / test failure triage | Drain3 log template mining to group failures by cause; flaky-test detection from run history |

## Inferences / Gaps
- **Stack tension with ADR-04:** most of these models are Python (GLiNER, GLiREL, SetFit, BERTopic), while ADR-04 requires a single process with no separate worker. Options: (a) export models to ONNX and run them with ONNX Runtime inside a .NET hosted service; (b) add a Python service, which needs a new ADR.
- **MVP order (inference):** explicit links + regex NER → embedding de-duplication → ML relation extraction.
- GitHub-specific triage tools have no comparative benchmark; most academic results use Bugzilla/Eclipse data.
- Unclear whether GLiNER-Relex weights are public.
