# Research manuscript authoring and collaborative editing tools (landscape as of Nov 2026)

Scope: editors and authoring environments researchers use to draft and co-write journal articles, conference papers and theses. Research done 2026-11-08 with a limited tool budget (15 calls). Items marked "[background, unverified this session]" come from prior knowledge and were not re-confirmed with a live source; they are listed only in Inferences/Gaps, never as cited findings.

## Which tools dominate, who owns them, and what do they cost?

### Takeaway
The market splits into (a) general word processors (Microsoft Word, Google Docs), which remain the default outside math-heavy fields; (b) LaTeX cloud editors, where Overleaf (Digital Science) is the incumbent with 25–30M+ claimed users and, since January 2026, OpenAI's free Prism is a direct AI-native challenger; (c) newer markup typesetters (Typst) and computational/structured authoring (Quarto, MyST/Curvenote); and (d) AI writing add-ons (Paperpal, SciSpace, Writefull) layered on top of Word/Overleaf. Publisher-owned structured editors (Authorea, Manuscripts.io under Atypon/Wiley) are low-visibility in 2025–2026.

### Cited Findings

**Overleaf (Digital Science)**
- Overleaf pricing (USD, Nov 2026 plans page): Free $0 (1 collaborator per project, 5 AI uses/day); Student $13/mo or $98/yr ($8.25/mo), 10 collaborators; Standard $25/mo or $199/yr ($16.75/mo), 10 collaborators, 10 AI uses/day; Pro $45/mo or $399/yr ($33.25/mo), unlimited collaborators, max AI with fair use; Organizations by quote — [Overleaf plans](https://www.overleaf.com/user/subscription/plans)
- Free plan restrictions: no track changes, history limited to the previous 24 hours, no Git/GitHub/Dropbox/Zotero/Mendeley/ReadCube integration; all of these are on paid plans — [Overleaf plans](https://www.overleaf.com/user/subscription/plans)
- Group/academic pricing: Standard and Pro have 1–20 user selectors; 20+ users go to sales for up to 35% volume savings; 40% academic discount for groups at degree-granting institutions; 7-day trials — [Overleaf plans](https://www.overleaf.com/user/subscription/plans)
- Organizations tier options include on-premises (Server Pro), FedRAMP Li-SaaS authorization and global AI feature controls; SSO, user admin and usage metrics on higher tiers — [Overleaf plans](https://www.overleaf.com/user/subscription/plans)
- No regional / purchasing-power pricing on the plans page; all prices in USD with taxes by billing address (relevant for Vietnam: no local VND pricing found) — [Overleaf plans](https://www.overleaf.com/user/subscription/plans)
- User counts (conflicting, all vendor-claimed): "20+ million" in a June 2025 Digital Science press release — [Digital Science, 2025](https://www.digital-science.com/press-releases/digital-science-launches-new-cutting-edge-ai-writing-tools-for-20-million-overleaf-users/); "over 25 million" on current Overleaf pages (per search snippet) and "over 30 million people" on the July 2026 blog post — [Overleaf blog, 2 Jul 2026](https://www.overleaf.com/blog/overleaf-ai-now-a-part-of-overleaf-plans). A third-party page claims 10M users across 6,800+ universities, which conflicts and is least reliable — [Stork.ai](https://www.stork.ai/en/overleaf-ai)

**OpenAI Prism (new, 2026)**
- Launched 27–28 Jan 2026 as a free, cloud-based, LaTeX-native workspace for scientific writing and collaboration, with GPT-5.2 (incl. GPT-5.2 Thinking) integrated — [GIGAZINE](https://gigazine.net/gsc_news/en/20260128-openai-prism); [Pulse 2.0](https://pulse2.com/openai-prism/)
- Built on Crixet, a cloud LaTeX platform OpenAI acquired — [GIGAZINE](https://gigazine.net/gsc_news/en/20260128-openai-prism); [heise](https://heise.de/-11157244)
- Free to anyone with a personal ChatGPT account; heise reported organizations could not yet use it at launch — [heise](https://heise.de/-11157244) (via search summary)
- No fixed collaborator limit ("as many colleagues as you need"); real-time co-editing, instant preview, whole-project AI context incl. previous drafts — [GIGAZINE](https://gigazine.net/gsc_news/en/20260128-openai-prism)
- Positioning differs by source: InfoQ framed it as an integrated writing/collaboration environment rather than AI-first, while OpenAI's page calls it an AI-first LaTeX editor — [InfoQ](https://infoq.com/news/2026/01/openai-prism) (via search summary)

**Typst (Typst GmbH)**
- Typst web app: Free plan "free forever" with 200 MB storage, 100 files/project, real-time collaboration; Pro adds review comments, private packages, email invitations, 2 GB / 1000 files per project, and experimental GitHub/GitLab sync; on-premises tier for organizations of 5+ members with custom pricing — [Typst pricing](https://typst.app/pricing/)
- Pro price listed at $7.99/month (monthly billing) by a third-party review site checked 22 Sep 2026 (not confirmed on official page) — [TechYorker](https://techyorker.com/products/typst/)
- Comments are a paid (Pro) feature; users have questioned this on the official forum — [Typst forum](https://forum.typst.app/t/why-arent-web-app-comments-a-free-feature/5672)
- Typst 0.15 (June 2026) added variable fonts, MathML equation export and a bundle export target; `typst eval` replaces `typst query` — [AlternativeTo news, Jun 2026](https://alternativeto.net/news/2026/6/typst-0-15-adds-variable-font-support-mathml-equation-export-and-bundle-export-target/)
- Community projects fill collaboration gaps, e.g., Collabst, a self-hosted collaborative Typst workspace — [Typst forum](https://forum.typst.app/t/introducing-collabst-a-self-hosted-collaborative-workspace-for-typst/8856)

**Authorea and Manuscripts.io (Atypon, a Wiley company)**
- Atypon acquired Authorea and Manuscripts and announced plans to merge them into a re-engineered, open-source authoring tool at manuscripts.io — [Library Technology Guides](https://librarytechnology.org/pr/24027/atypon-acquires-authorea-and-manuscripts-and-signals-its-plans-for-open-science/?Row=8) (search summary dates it Feb 2019; see Gaps for conflicting date)
- Authorea (founded 2013) auto-formats papers to journal styles and exports submission-ready files — [Wikipedia: Authorea](https://wikipedia.com/wiki/Authorea)
- Wiley lists authoring tools for its journal authors — [Wiley Author Services](https://authors.wiley.com/author-resources/Journal-Authors/Prepare/authoring-tools/index.html)

**Curvenote**
- Curvenote: authoring and publishing tools for researchers, societies and institutes, focused on computational research and moving beyond static PDFs to interactive, reproducible content; HQ Calgary, Canada — [ROR case study, Nov 2024](https://ror.org/blog/2024-11-15-case-study-curvenote/); [VCBacked](https://www.vcbacked.co/company/curvenote)
- Pricing data only from stale third parties: Pro $12/mo, Team $15/user/mo, limited free plan (last updated 2021) — [SaaSWorthy](https://www.saasworthy.com/product/curvenote/pricing); "from $12/mo billed yearly", free plan — [SpotSaaS](https://www.spotsaas.com/product/curvenote/pricing)

**AI writing add-ons**
- Paperpal: Word add-in with sidebar suggestions; covers Word, Google Docs, Overleaf and web; Prime ~$25/mo or ~$139–144/yr (sources conflict); free tier ~200 edits/month — [Researcher.Life blog](https://researcher.life/blog/article/paperpal-review-key-features-pricing-plans-and-how-to-use/); [Capterra](https://www.capterra.com/p/10003076/Paperpal/); [Techpresso](https://academy.techpresso.co/reviews/is-paperpal-worth-it)
- SciSpace: tiers Basic/Premium/Advanced/Max with credit-based agent workflows; entry ~$12/mo annual per its own comparison page; oriented more to literature review/PDF work than drafting — [SciSpace vs Paperpal](https://scispace.com/compare/paperpal); [Manusights](https://manusights.com/blog/paperpal-vs-scispace)

**Big AI labs (other than OpenAI)**
- Google Gemini can generate downloadable Word, Excel, PDF, Markdown and LaTeX files from chat (an export feature, not a dedicated manuscript editor; article date not confirmed) — [Gulf News](https://gulfnews.com/technology/media/google-gemini-can-now-create-word-excel-and-latex-files-in-one-tap-1.500524092)
- Anthropic launched Claude "Research" plus Google Workspace integration in April 2025 (research/search, not a manuscript editor) — [SiliconANGLE, 15 Apr 2025](https://siliconangle.com/2025/04/15/anthropic-adds-research-tool-google-workspace-integration-claude)
- Community (non-Anthropic) tools: "Claude Scientific Writer" CLI generating LaTeX papers, and "ClaudePrism", a local open-source writing workspace using Claude Code — [LinkedIn post](https://ua.linkedin.com/in/andrey-yanovsky-aa295070); [gentic.news](https://gentic.news/tag/academic-tools)

### Inferences
- Prism's free, unlimited-collaborator offer undercuts Overleaf's paywall on track changes, full history, Git sync and >1 collaborator; Overleaf's July 2026 move to bundle AI into all plans looks like a competitive response (timing is suggestive, causation not confirmed by a source).
- Pricing for researchers in lower-income countries (e.g., Vietnam) is USD-only at Overleaf; free Prism and free Typst/Quarto lower the cost barrier there.
- No dedicated Anthropic or Google manuscript editor was found as of Nov 2026; OpenAI is the only frontier lab with a first-party paper-writing workspace.

### Gaps
- Ownership details not re-verified this session [background, unverified]: Overleaf merged with ShareLaTeX (2017) and is part of Digital Science (Holtzbrinck group); Writefull was acquired by Digital Science (~2022); Wiley acquired Atypon (2016); Typst GmbH is Berlin-based and open-sourced its compiler in 2023; Quarto is free/open-source from Posit; Curvenote's founders co-develop MyST Markdown with the Jupyter/Executable Books community.
- Authorea acquisition date: search summary says Feb 2019, prior knowledge suggests Authorea was acquired in early 2018 and Manuscripts.app in 2019 — unresolved.
- Microsoft Word/Copilot and Google Docs/Gemini research-specific features and pricing were not researched (budget). Word's share of manuscripts is assumed dominant but not quantified.
- Prism pricing changes after launch, organizational/Edu availability later in 2026, and user numbers: no source found.
- Typst user counts and funding: no reliable source found (one aggregator cites ~52.8k GitHub stars, undated).
- Current Curvenote pricing (official page not fetched); current status of manuscripts.io product.
- Notion/Obsidian use for papers: not researched.

## Collaboration, versioning, track changes, templates, export, and known pain points

### Takeaway
Overleaf gates the key collaboration features (track changes, full history, Git/Zotero sync, >1 collaborator) behind paid plans; Typst gates comments and Git sync behind Pro; Prism offers real-time co-editing free. Core pain points are LaTeX's learning curve and slower writing, Word↔LaTeX conversion, and journal format requirements.

### Cited Findings
- Overleaf: track changes on Student/Standard/Pro/Org only; Free history = 24 hours; full history with restore on paid plans; Git, GitHub, Dropbox, Zotero, Mendeley, ReadCube on paid plans — [Overleaf plans](https://www.overleaf.com/user/subscription/plans)
- Overleaf AI (bundled from 2 Jul 2026): Error Assist (explains compile errors), AI Assistant (chat for LaTeX, writing, code, paraphrasing), Citation Reviewer (flags unsupported statements, suggests papers from Dimensions), Paraphrase and "Make scientific" language tools; AI Assistant not on Free or Overleaf Commons basic; institutional "Overleaf Commons AI" gives max allowance — [Overleaf blog](https://www.overleaf.com/blog/overleaf-ai-now-a-part-of-overleaf-plans)
- Overleaf product survey: 81.6% of respondents use AI in research/studies; 60% use AI for LaTeX support (vendor survey, sample not stated) — [Overleaf blog](https://www.overleaf.com/blog/overleaf-ai-now-a-part-of-overleaf-plans)
- AI Assist was originally a paid add-on built on Writefull tech, launched June 2025 — [Digital Science, 2025](https://www.digital-science.com/press-releases/digital-science-launches-new-cutting-edge-ai-writing-tools-for-20-million-overleaf-users/)
- Prism: LaTeX rendering, citation management, equation conversion (incl. whiteboard/handwritten to LaTeX per coverage), automatic error checking, literature search incl. arXiv, Zotero sync — [GIGAZINE](https://gigazine.net/gsc_news/en/20260128-openai-prism); [Pulse 2.0](https://pulse2.com/openai-prism/)
- Typst: real-time collaboration free; review comments, email invites, GitHub/GitLab sync (experimental) are Pro-only — [Typst pricing](https://typst.app/pricing/)
- 2014 controlled study (40 researchers): LaTeX users were slower, wrote less text in the same time, and made more typesetting, orthographic, grammatical and formatting errors than Word users, even on some tasks favoring LaTeX (2014 data) — [Knauff & Nejasmic, PLOS ONE 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4272305)
- Anecdotal: journals often require Word for text with LaTeX only for math-heavy manuscripts; many humanities venues reportedly do not accept LaTeX; Word→journal-template conversion forces starting from the template; LaTeX→.doc conversion described as "time-consuming" — [r/Professors thread, Feb 2024](https://lr.eu.psf.lt/r/Professors/comments/1axzppb/submitting_papers_in_latex_in_humanities); [Lingtyp list, 2015](https://listserv.linguistlist.org/pipermail/lingtyp/2015-July/004752.html); [r/PhD thread, Jan 2024](https://lr.eu.psf.lt/r/PhD/comments/192enxq/lpt_start_writing_your_documents_using_latex) (all anecdotal)
- Authorea: automatic journal-style formatting and submission-ready output — [Wikipedia: Authorea](https://wikipedia.com/wiki/Authorea)

### Inferences
- Version confusion and stale figures are structural in text-only editors (Word/Docs/Overleaf without Git): figures are pasted/uploaded artifacts with no link back to the data/code that produced them.
- Dual-format collaboration (Word-using coauthors vs LaTeX-using coauthors) remains unsolved by any single tool; conversion pain is repeatedly mentioned.

### Gaps
- Word track-changes/merge-conflict pain points and Google Docs limits (citations, equations) were not sourced this session.
- No source found for quantitative data on "figures/tables going stale" or version confusion.
- Brischoux & Legagneux (2009, "Don't format manuscripts", The Scientist) could not be located via search; its content is not cited.

## Adoption data (Overleaf, LaTeX vs Word by discipline, Typst growth)

### Takeaway
Only vendor-claimed figures exist for Overleaf (20M+ in 2025 → 25–30M+ in 2026). Discipline split is well known qualitatively (LaTeX in math/physics/CS/engineering; Word in medicine, life sciences, law, business) but no recent measured percentages were found. Typst growth data is thin.

### Cited Findings
- Overleaf: 20M+ users (June 2025) — [Digital Science](https://www.digital-science.com/press-releases/digital-science-launches-new-cutting-edge-ai-writing-tools-for-20-million-overleaf-users/); 30M+ (July 2026) — [Overleaf blog](https://www.overleaf.com/blog/overleaf-ai-now-a-part-of-overleaf-plans)
- Word predominates in medicine, law, business and life sciences; LaTeX is common in mathematics, physics, CS and engineering (qualitative, 2014) — [Knauff & Nejasmic, PLOS ONE 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4272305)
- In astronomy, PDF-only arXiv submissions had about half as many equations as those with LaTeX sources (study on LaTeX use vs equation count) — [UTB catalog record](https://vufind-test.katalog.k.utb.cz/SummonRecord/FETCH-LOGICAL-c270t-1962b108853dc4155b2bc4777a785d11655b29454dfc16802a306827fc13e7183)
- Typst GitHub stars ~52.8k per an aggregator (undated, low reliability) — [Doolpa](https://doolpa.com/article/typst)

### Inferences
- Overleaf claims ~50% user growth in about a year (20M → 30M), but these are registered-account counts, not active users.

### Gaps
- No 2024–2026 survey with LaTeX vs Word share by discipline found; no Nature survey on authoring tools found in this session.
- No Prism user numbers, no Typst active-user numbers, no data on Typst acceptance by journals.

## Which tools connect manuscripts to data, code and figures

### Takeaway
Computational authoring (Quarto, MyST/Curvenote) is the main approach that links text to code and data; Overleaf and Typst link only through Git sync on paid plans; Word, Google Docs and Prism treat text largely in isolation (Prism links to literature, not to data).

### Cited Findings
- Curvenote targets computational research with interactive, reproducible, richly linked content rather than static PDFs — [ROR case study](https://ror.org/blog/2024-11-15-case-study-curvenote/); it integrates with external repositories rather than storing large datasets itself (Mar 2026 briefing, low-authority source) — [Rosa Del Mar briefing](https://intelligence-web.pages.dev/paper/2026-03-22/base-briefing--synthesize_20260325_174848_045038-continous-science-foundation-curvenote-scientific-research-data-)
- Overleaf Git/GitHub/Dropbox sync on paid plans only — [Overleaf plans](https://www.overleaf.com/user/subscription/plans)
- Typst GitHub/GitLab sync is Pro-only and experimental — [Typst pricing](https://typst.app/pricing/)
- Overleaf Citation Reviewer connects text to the literature (Dimensions) — [Overleaf blog](https://www.overleaf.com/blog/overleaf-ai-now-a-part-of-overleaf-plans)

### Inferences
- No mainstream editor connects a claim in the manuscript to a specific dataset version, test run or figure-generation script with change tracking; this is the gap a "work-with-evidence" product would target.

### Gaps
- Quarto/R Markdown/MyST features (executable cells, cross-refs, journal templates via Quarto extensions, JATS export) not verified with sources this session [background, unverified].

## Recent changes 2024–2026 (AI features, acquisitions, pricing)

### Takeaway
Two decisive events: OpenAI's acquisition of Crixet and free launch of Prism (Jan 2026), and Overleaf's switch from a paid AI add-on (June 2025) to AI bundled in all plans (July 2026). Typst continues steady releases (0.15, June 2026).

### Cited Findings
- June 2025: Digital Science launches AI Assist for Overleaf (Writefull-based) as an add-on — [Digital Science](https://www.digital-science.com/press-releases/digital-science-launches-new-cutting-edge-ai-writing-tools-for-20-million-overleaf-users/)
- Jan 2026: OpenAI acquires Crixet, launches free Prism with GPT-5.2 — [GIGAZINE](https://gigazine.net/gsc_news/en/20260128-openai-prism)
- 2 Jul 2026: Overleaf AI included in all plans with tiered allowances — [Overleaf blog](https://www.overleaf.com/blog/overleaf-ai-now-a-part-of-overleaf-plans)
- June 2026: Typst 0.15 — [AlternativeTo](https://alternativeto.net/news/2026/6/typst-0-15-adds-variable-font-support-mathml-equation-export-and-bundle-export-target/)
- April 2025: Claude Research + Google Workspace integration — [SiliconANGLE](https://siliconangle.com/2025/04/15/anthropic-adds-research-tool-google-workspace-integration-claude)

### Inferences
- AI in the editor is becoming table stakes; differentiation is shifting to integration (citations, data, review workflows).

### Gaps
- Microsoft 365 Copilot / Word research features, Google Docs Gemini changes, and any Overleaf price increases in 2024–2026 were not researched.
- Vietnam-specific aspects: none found beyond USD-only Overleaf pricing; Vietnamese language support in these editors was not checked.
