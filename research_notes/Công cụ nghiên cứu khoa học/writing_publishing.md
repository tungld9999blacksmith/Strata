# Scientific writing, editing, collaboration and manuscript-submission tools (state as of Nov 2026)

Scope: tools that help researchers draft, edit, format, collaborate on and submit papers, plus integrity screening and publisher AI policies. Pure literature-search tools and reference managers are excluded. Research date: 2026-11-08. Many figures come from vendor pages or third-party aggregators; confidence is flagged where relevant.

## 1. Collaborative authoring (Overleaf, Typst, Authorea, Curvenote, Word + Copilot, Google Docs + Gemini, Quarto/Jupyter, OpenAI Prism)

### Takeaway
Overleaf (Digital Science) is still the default LaTeX collaboration platform and folded AI into every paid tier in July 2026. Its biggest new competitive threat is OpenAI's free, GPT-5.2-powered LaTeX workspace Prism (launched Jan 2026). Typst is the main open-source challenger on typesetting. Quarto and MyST/Curvenote own the "reproducible / computational article" niche. Word and Google Docs compete through bundled agents (Copilot Researcher, Gemini) rather than academic-specific features.

### Cited Findings
**Overleaf (Digital Science, part of Holtzbrinck)**
- June 2025: Digital Science launched "AI Assist" for Overleaf as an optional add-on that brought Writefull language features into Overleaf, with limited free uses and a paid upgrade. The release cited "20+ million Overleaf users" — [Digital Science press release, 24 Jun 2025](https://www.digital-science.com/press-releases/digital-science-launches-new-cutting-edge-ai-writing-tools-for-20-million-overleaf-users/)
- Dec 2025: a research-focused assistant with a citation reviewer went into closed beta for Overleaf Labs users. The reviewer flags statements that need references and suggests references from Dimensions — [Overleaf Labs announcement via Newsfile](https://www.newsfilecorp.com/release/277432)
- 2 Jul 2026: Overleaf announced "Overleaf AI" is now part of all plans at no extra cost. It includes Error Assist (explains LaTeX compile errors), an AI Assistant (chat for LaTeX help, writing improvement, tables/equations, paraphrasing), a Citation Reviewer (flags unsupported claims, suggests papers from Dimensions; only the "scan for unsupported statements" tool is grounded in Dimensions, while chat output is LLM-generated), and the language tools "Paraphrase" and "Make scientific". The post also introduced "Commons AI", an institutional tier that gives everyone at a university the Max allowance plus the AI Assistant. Overleaf states that user content is "never used to train AI models without explicit consent". The post says more than 30 million people use Overleaf; 81.6% of surveyed users use AI in research or studies and 60% use AI for LaTeX support — [Overleaf blog, 2 Jul 2026](https://www.overleaf.com/blog/overleaf-ai-now-a-part-of-overleaf-plans)
- User count conflict: 20M+ in June 2025 ([Digital Science](https://www.digital-science.com/press-releases/digital-science-launches-new-cutting-edge-ai-writing-tools-for-20-million-overleaf-users/)), 25M+ in a 2026 summary, and 30M+ in the July 2026 post ([Overleaf blog](https://www.overleaf.com/blog/overleaf-ai-now-a-part-of-overleaf-plans)). These are registered users, not active users.
- Current pricing (Overleaf plans page, Nov 2026):
  - Free: $0, 1 collaborator, 5 AI uses/day, no AI Assistant.
  - Student: $13/mo or $98/yr, 10 collaborators, 5 AI uses/day plus the AI Assistant.
  - Standard: $25/mo or $199/yr, 10 collaborators, 10 AI uses/day.
  - Pro: $45/mo or $399/yr, unlimited collaborators, "Max" AI (fair use).
  - Groups: priced per license, 10% group savings, 40% academic discount.
  - Organizations (20+ users): contact sales; SSO, audit logs, optional FedRAMP or on-prem hosting, up to 35% volume discount, global AI controls. Individuals can switch AI off.
  — [Overleaf plans](https://www.overleaf.com/user/subscription/plans)

**OpenAI Prism (new entrant, 2026)**
- OpenAI launched Prism, a free, cloud-based, AI-native LaTeX workspace for drafting, revision, collaboration and publication prep, with GPT-5.2 built into the workflow. It grew out of Crixet, a LaTeX editor that OpenAI acquired. Features include AI editing with the full manuscript as context, equation and citation help, and turning whiteboard equations or diagrams into LaTeX. It only needs a personal ChatGPT account; organization accounts were not supported at launch — [OpenAI, "Introducing Prism"](https://openai.com/blog/introducing-prism); [InfoQ, Jan 2026](https://infoq.com/news/2026/01/openai-prism); [Neowin](https://www.neowin.net/news/openai-unveils-prism-a-gpt-52-powered-workspace-for-scientists/)
- One report says Prism can search arXiv and other databases to build bibliographies — [Gigazine, 28 Jan 2026](https://gigazine.net/gsc_news/en/20260128-openai-prism)
- Date conflict: OpenAI's blog is dated 27 Jan 2026 and Gigazine says 28 Jan. A secondary source gives 11 Feb 2026, possibly a later rollout — [search summary citing paperguide/Product Hunt sources](https://paperguide.ai/de/blog/best-ai-paper-writing-tools/)

**Typst**
- Open-source, Rust-based typesetting system licensed under Apache-2.0, positioned as a modern alternative to LaTeX. Releases: 0.14.2 on 12 Dec 2025; 0.15.x is current in 2026, and LWN covered 0.15 — [issoh.co.jp guide](https://www.issoh.co.jp/md/tech/5507); [braindetox summary of LWN coverage](https://braindetox.kr/posts/typst_0_15_lwn_big_strides_2026.html)
- The typst.app web editor has three tiers: Free (200 MB, 100 files/project), Pro (about $7.99/mo, 14% annual discount, 2 GB, 1,000 files/project, review comments, private packages, experimental GitHub/GitLab sync, Zotero/Mendeley sync) and On-Premises. First-time subscribers can get a refund within 14 days — [Typst pricing](https://typst.app/pricing/); [korben.info](https://korben.info/en/download/typst-open-source-compiler-markup-to-pdf/)
- Funding: NLnet / NGI Zero Core granted funding for "Typst HTML" (HTML export), starting June 2024. No VC round was found — [NLnet](https://nlnet.nl/project/Typst-HTML/)
- Journal adoption is emerging. IJIMAI published a paper on Typst written in Typst with an official journal Typst template (preprint dated Feb 2026). Conference templates exist, e.g. Forum Acusticum 2026 and LIPIcs — [Typst forum](https://forum.typst.app/t/a-paper-about-typst-written-in-typst-and-with-an-official-typst-based-template-in-the-ijimai-journal/8073); [Typst Universe: forum-acusticum-2026](https://typst.app/universe/package/forum-acusticum-2026)

**Curvenote / MyST, Quarto, Jupyter ("reproducible / computational papers")**
- The SciPy Proceedings moved to MyST Markdown + Curvenote in 2024. Each article is an interactive web page with deep linking and citation previews. Authors preview locally with `myst start` and submit through a GitHub pull request. Curvenote's stated aim is to "free science from static PDF documents" — [SciPy Proceedings, "Continuous Tools for Scientific Publishing"](https://proceedings.scipy.org/articles/NKVC9349)
- AGU "Notebooks Now!": AGU accepts computational-notebook research articles authored in either MyST Markdown or Quarto, standardized and post-processed by Curvenote. The MyST and Quarto teams worked together in shared working groups to converge on a common output — [AGU Notebooks authoring guide](https://notebooks.agu.org/authoring); [AGU preparing notebooks](https://notebooks.agu.org/preparing)
- Quarto (Posit, open source) has a "manuscripts" project type and journal-article formats. Alberto Pepe (Wiley/Atypon/Authorea) is listed as a contributor to the journal-format effort — [Reproducible Manuscripts with Quarto](https://jjallaire.quarto.pub/reproducible-manuscripts-with-quarto/). USGS publishes a reproducible-manuscript Quarto template — [USGS](https://www.usgs.gov/publications/a-reproducible-manuscript-workflow-a-quarto-template)

**Authorea (Wiley / Atypon)**
- Authorea is a free online authoring environment that mixes code, notes and text and can serve articles as preprints. No 2025–2026 product news was found — [Qeios review mention](https://www.qeios.com/read/BS78NF/pdf)

**Microsoft Word + Copilot; Google Docs + Gemini**
- The Microsoft 365 Copilot "Researcher" agent is available inside Word for Copilot-licensed users on Windows, web and Mac, supports 37 languages and runs on OpenAI models with Copilot orchestration. Microsoft roadmap items RM497833/497913 add easier entry points on the Word canvas. Word, Excel and PowerPoint "agents" also rolled out — [M365 admin roadmap RM497833](https://mc.merill.net/message/RM497833); [Topedia, Sep 2025](https://blog-en.topedia.com/2025/09/researcher-and-other-microsoft-copilot-agents-in-word/); [Microsoft Tech Community](https://techcommunity.microsoft.com/t5/driving-adoption-blog/word-excel-and-powerpoint-agents-in-microsoft-365-copilot/ba-p/4497690)
- Gemini is built into Google Docs. Its Deep Research mode produces source-linked reports. Third-party review (June 2026): the default model is Gemini 3.5 Flash, with 3.1 Pro and Deep Think for heavier reasoning — [geotoolbox comparison](https://geotoolbox.ai/blog/copilot-vs-gemini) (third-party, not Google documentation)

### Inferences
- The LaTeX collaboration market is being redefined by bundled AI. Overleaf's July 2026 shift from a paid AI add-on to "AI included in all plans" came about five months after OpenAI launched a free AI-native LaTeX editor. This looks like a defensive move. Its moat is now its installed base, institutional (Commons) contracts and Dimensions-grounded citation checking, rather than the editor itself.
- Overleaf's differentiator is "grounded" assistance: citation suggestions from real Dimensions records, plus a no-training data policy. This targets the main pain point of LLM writing tools, hallucinated references.
- Generic office suites (Word/Docs) win on distribution but lack journal-specific checks, LaTeX, and field-specific language editing. Academic vendors therefore integrate as plug-ins into Word, Google Docs and Overleaf instead of competing as editors.
- Reproducible and computational articles (MyST, Quarto, Curvenote) are niche but have institutional pull from AGU and SciPy. This is the clearest path toward "papers linked to code, data and evidence", which is conceptually close to Strata's work-evidence linkage.

### Gaps
- No official Prism usage numbers, pricing beyond "free", or 2026 roadmap (organization/enterprise accounts) were found.
- No Typst user numbers or company revenue/funding (beyond the NLnet grant) were found.
- No Curvenote funding or pricing details were verified. Authorea's 2025–2026 status (active development or maintenance mode) is unclear.
- Overleaf revenue and paying-user counts are not disclosed. Digital Science is privately held (Holtzbrinck), so it has no public financials.
- Microsoft and Google: no official documentation on academic citation-style formatting or source verification was found.

## 2. AI academic writing and language editing (Paperpal/Editage, Writefull, Trinka, Grammarly, Jenni, Thesify, Yomu, SciSpace, general LLMs)

### Takeaway
The category has split into (a) language-polishing assistants for non-native English authors (Paperpal/Cactus, Trinka/Crimson, Writefull/Digital Science), which are moving into submission-readiness checks and publisher B2B; (b) student-heavy generative drafting tools (Jenni ~$10–12M ARR, Yomu, SciSpace); and (c) "integrity-preserving" co-writers (Thesify, Grammarly Authorship) that log human vs. AI contributions. Prices cluster at about $8–25/month. General LLMs (ChatGPT, Claude, Gemini) are the real competitor: detectable LLM-style text appears in roughly 13–22% of 2024 abstracts, depending on field and method.

### Cited Findings
**Paperpal (Cactus Communications, also owner of Editage, R Discovery, Mind the Graph)**
- Paperpal announced it crossed 3 million users, in a release quoting Nishchay Shah, Group CTO & EVP Products & AI, Cactus — [Tribune India / PR Newswire](https://www.tribuneindia.com/news/business/paperpal-crosses-3-million-users-strengthening-global-footprint-as-a-trusted-ai-academic-writing-and-research-assistant-2-2); [PR Newswire MX](https://www.prnewswire.com/mx/comunicados-de-prensa/paperpal-cuenta-con-3-millones-de-usuarios-lo-que-fortalece-su-presencia-mundial-como-asistente-de-investigacion-y-redaccion-academica-de-ia-de-confianza-302624437.html). A Japanese press release gives "more than 5 million researchers and graduate students" — [PR Times](https://prtimes.jp/main/html/rd/p/000000107.000006186.html) (it is unclear whether this counts Paperpal only or the wider Cactus user base).
- Pricing is inconsistent across sources. Older aggregators list Prime at $19/mo or $99/yr with a free tier of 200 AI suggestions/month. A 2 Nov 2026 article citing Paperpal's help center (as of 29 Oct 2026) gives Prime at $25/mo or $144/yr, with a free plan of 200 edits/month — [Manusights, "Is Paperpal worth it"](https://manusights.com/blog/is-paperpal-worth-it); Capterra lists a "Starting Price US$25.00" — [Capterra](https://www.capterra.com/p/10003076/Paperpal/)
- Submission readiness: Paperpal Preflight (launched around 2021) runs 30+ language and technical checks (word count, language quality, age of references…) and is used by publishers including Emerald, IOP Publishing, ASCO, AAA and the Royal Society. Aries Systems (Editorial Manager) partnered with Cactus to integrate Paperpal — [Cactus/Emerald](https://cactusglobal.com/press/paperpal-preflight-partners-with-emerald-publishing-to-offer-30-high-quality-language-and-technical-improvement-checks-for-a-smooth-author-submission-journey/); [Cactus/IOP](https://cactusglobal.com/media-center/paperpal-preflight-partners-with-iop-publishing-to-provide-ai-powered-language-and-technical-checks-for-smooth-author-submission-journeys/); [Aries–Cactus](https://cactusglobal.com/media-center/aries-systems-and-cactus-partner-to-simplify-research-writing-and-editing-through-paperpal/). As of Oct 2026, Preflight is pitched mainly to publishers and institutions, while authors get a "Submission Readiness Checker" with 30+ checks — [Manusights review, Oct 2026](https://manusights.com/blog/paperpal-review-2026)
- Cactus bundles its AI products as "Editage Plus". In Jan 2025, Learnbase became a reseller of Editage services plus Paperpal, R Discovery and Mind the Graph — [Business Wire, 23 Jan 2025](https://www.businesswire.com/news/home/20250123116305/en). Cactus acquired Kolabtree in Aug 2023 — [CB Insights](https://www.cbinsights.com/investor/cactus-communications)

**Writefull (Digital Science)**
- Acquired by Digital Science. Its CEO says Writefull now also serves publishers with manuscript categorization, structural checks, metadata extraction and copy editing. In June 2025 its features were embedded in Overleaf as AI Assist, and the release pitches publisher efficiencies across submission, copy editing and QC — [Digital Science press release](https://www.digital-science.com/press-releases/digital-science-launches-new-cutting-edge-ai-writing-tools-for-20-million-overleaf-users/)
- A third-party review claims use by 1,500+ institutions and publishers such as CUP, Springer Nature and RSC (unverified) — [englishfix review](https://englishfix.pages.dev/reviews/writefull)

**Trinka (Crimson Interactive, which also owns Enago)**
- Positioned as a privacy-first grammar and language assistant for academic and technical writing. Plans (Nov 2026):
  - Basic: free, 5,000 words/month, 5 AI writing requests/month.
  - Premium: 25 AI requests/month, 90-day data auto-deletion, no AI training.
  - Premium Plus: 1,000 AI requests/month, file translation.
  - Confidential Data: $300/yr, 3,000 AI requests/month, real-time data deletion, offline grammar checker.
  - Institutions/Enterprise: custom pricing with no-cost pilots.
  - Credit-based add-ons: plagiarism check (24–36 credits per report), AI detector, citation checker and formatter. Journal Finder is on all plans. Premium and Premium Plus prices were not shown; yearly billing is advertised as "save 67%".
  — [Trinka pricing](https://www.trinka.ai/pricing)
- University libraries license Trinka. Example: Boğaziçi University trial running to 3 Jul 2026 — [Boğaziçi library](https://library.bogazici.edu.tr/en/news/trinka-now-available-trial-access)

**Grammarly (now under the Superhuman corporate brand)**
- In 2025, Grammarly Inc. acquired the Superhuman email client and renamed the parent company "Superhuman". The Grammarly writing product keeps its name. It launched "Superhuman Go", proactive writing agents — [Engadget](https://www.engadget.com/ai/grammarly-has-rebranded-to-superhuman-151001417.html); [Fast Company](https://www.fastcompany.com/91427120/inside-the-superhuman-effort-to-rebrand-grammarly); [Superhuman blog](https://blog.superhuman.com/grammarlys-writing-agents-become-proactive-with-go/)
- Authorship (launched Sep 2024) labels text as typed, AI-generated, AI-edited or pasted. It is now on by default in Superhuman's higher-education docs product, and students choose whether to share the report. It works in Google Docs, Word and Canvas. It is bundled in an "Authenticity Suite" with an AI Detector, Plagiarism Checker and Citation Finder — [Grammarly blog](https://www.grammarly.com/blog/company/superhuman-authorship-docs/); [Wikipedia](https://en.wikipedia.org/wiki/Grammarly)

**Jenni AI**
- Generative academic drafting assistant (autocomplete with citations). Bootstrapped, with no VC per Latka. Revenue estimates vary:
  - About $7.0M ARR in July 2025 (Sacra, which shows a decline from $7.6M at end-2024) — [Sacra](https://sacra.com/c/jenni-ai)
  - $10M+ ARR in early 2025, up from $1.8M in 2023 and $8M in 2024, with a nine-person team (TMTPost, citing internal figures) — [TMTPost, Dec 2025](https://en.tmtpost.com/post/7814928)
  - $12M ARR, about $1M MRR, in April 2026 (ARR Club) — [ARR Club](https://www.arr.club/jenni/jenni-arr-hit-12m-1m-mrr)
- User counts are unverified: 4M users around Sep 2024 per ARR Club — [ARR Club](https://www.arr.club/signal/jenni-ai-arr-at-8m-hit-4m-users). Users are split roughly evenly between undergraduate and graduate students — [Sacra](https://sacra.com/research/jenni-ai-the-chegg-of-generative-ai/)

**Thesify**
- Feedback-oriented academic writing assistant: it gives feedback rather than ghostwriting. Pricing verified May 2026 is about $14.95/mo after a 7-day trial, with about 58% annual discount; institutional plans are custom — [third-party review](https://1-1uh.pages.dev/blog/thesify-ai/); [SourceForge listing](https://www.sourceforge.net/software/product/Thesify)
- "Coauthor" product: tags each edit as AI-generated or human-written and proposes edits as track changes for the author to accept or reject — [Thesify Coauthor](https://www.thesify.ai/coauthor)

**Yomu AI**
- Student-focused academic writing assistant. Pricing is unclear: reported at $11–19/mo, the legacy pay-as-you-go Starter plan was reportedly retired in 2026, and new users are routed to Pro/Ultra — [softwares.com pricing estimate](https://www.softwares.com/software/yomu-ai/pricing); [Capterra](https://www.capterra.com/p/10026056/Yomu/) (low-confidence sources)

**SciSpace (PubGenius Inc., formerly Typeset.io, Bangalore/US)**
- AI Writer: autocomplete, edit suggestions, and citations drawn from 280M+ papers. SciSpace Agent launched July/Aug 2025 (claims 150+ academic tools; #1 Product of the Day on Product Hunt) and a Biomedical Agent followed in Dec 2025. Freemium pricing, about $12/mo billed annually or $20/mo monthly — [AI Agent Index](https://theaiagentindex.com/agents/scispace); [Product Hunt, SciSpace Agent](https://www.producthunt.com/p/typeset/scispace-agent)
- Funding and users conflict: about $850–890K seed per directories; Inc42 names Inventus Capital and Silicon Valley Quad as investors; users are reported as 1M+ or "4.5M researchers" — [Inc42](https://inc42.com/startups/how-scispace-has-become-the-chatgpt-for-researchers-academicians); [everydev](https://www.everydev.ai/developers/pubgenius-inc)

**Elsevier LeapSpace (formerly ScienceDirect AI)**
- Elsevier added Writing Coach (an encrypted private drafting space with AI suggestions the author controls), Claim Radar (checks how claims align with published literature) and Compare Tables. LeapSpace is built on 20M+ full-text articles and books, 1,000+ publishing partners and 100M+ Scopus records — [Research Information](https://www.researchinformation.info/?p=8909); [Techleap feed](https://finder.techleap.nl/news/feed/elsevier-expands-leapspace-ai-workspace-with-writing-coach-and-agentic-tools-for-research-workflow); [AUEB library](https://aueb.gr/en/lib/content/sciencedirect-ai)

**General LLMs used for writing (evidence of prevalence)**
- Stanford study (Nature Human Behaviour, 2025), covering 1.1M+ papers and preprints from 2020–2024: by Sep 2024, 22.5% of computer science abstracts showed evidence of LLM modification, versus 7.7% of math abstracts — [Fast Company](https://www.fastcompany.com/91383240/how-scientists-caught-ai-writing-their-colleagues-papers)
- Kobak et al. (Science Advances, 2025): about 13.5% of 2024 PubMed abstracts were likely written with LLM help — [CUNY summary](https://apicciano.commons.gc.cuny.edu/2025/08/10/new-study-ai-generated-text-surges-in-research-papers)
- Nature survey of 5,229 researchers (2025): 28% had used AI to write papers; 45% said AI use in abstracts is acceptable if disclosed and 33% said it should not be used — [UNU C3 blog](https://c3.unu.edu/blog/the-silent-revolution-how-ai-has-quietly-transformed-scientific-writing)
- NBER working paper (2026): estimated AI-written share of US STEM dissertation abstracts rose from 1.7% (2023) to 18.8% (2025) and 29.4% (Jan–May 2026) — [AI Weekly](https://aiweekly.co/alerts/nber-phds-who-draft-with-ai-less-likely-to-stay-in-academia)
- A multi-database full-text analysis of LLM language change after ChatGPT — [arXiv 2509.09596](https://arxiv.org/pdf/2509.09596)

### Inferences
- Specialist academic writing assistants are under pressure from both sides: general LLMs (free or about $20/mo, more capable) and bundled AI in Overleaf, Word and Docs. Their defensible assets are (1) privacy and no-training guarantees (Trinka Confidential, Overleaf, Writefull), (2) journal- and publisher-specific checks (Preflight, Submission Readiness, publisher B2B integrations), (3) grounded citations from real databases (Dimensions, SciSpace's 280M papers) and (4) authorship provenance logs (Grammarly Authorship, Thesify Coauthor).
- Cactus, Crimson and Digital Science run "dual-sided" models: they sell to authors (B2C freemium) and to publishers and institutions (B2B checks embedded in Editorial Manager/ScholarOne). This is where pricing power is moving.
- Jenni's numbers (about $10M ARR with about 9 staff) show the student segment is profitable but likely seasonal, with heavy churn. The conflicting estimates (Sacra showing a decline vs. ARR Club showing growth) mean the trajectory is uncertain.
- Self-reported AI use (28%) is well below the estimated share of detectable LLM text. This disclosure gap creates demand for provenance tools.

### Gaps
- Grammarly/Superhuman pricing and academic user numbers, and any 2025 funding figures, were not verified in this session.
- Writefull's standalone pricing page could not be fetched (404). Trinka Premium/Premium Plus prices were not shown on its pricing page.
- No official user counts for Writefull, Trinka, Thesify or Yomu were found.
- Cactus Communications revenue and valuation are not public (private company; CB Insights data paywalled).
- No official usage stats on researchers using Claude or Gemini specifically for paper writing were found. Only aggregate LLM-prevalence studies exist.

## 3. Human editing services (Editage, AJE / Springer Nature, Enago) and the impact of AI

### Takeaway
The large human editing brands have all repositioned as "AI first pass + human expert" hybrids: AJE Digital Editing, Editage Plus / Paperpal, and Enago + Trinka. None discloses demand or revenue trends. Indirect evidence suggests generative AI hits cheaper, generic editing hardest. Human editing keeps value for high-stakes, technical-accuracy and journal-response work.

### Cited Findings
- AJE (Research Square; Springer Nature has a stake/relationship) launched an AI-based "Digital Editing" service under the AJE Digital brand that edits a full manuscript in under 10 minutes, combining deep learning with its human editors — [STM Publishing News](https://www.stm-publishing.com/aje-launches-powerful-new-ai-based-editing-service). AJE also launched an AI-based English translation service — [STM Publishing News](https://www.stm-publishing.com/category/tech/page/41/)
- Springer Nature expanded its AI-driven digital editing services to book authors and editors for free — [STM Publishing News](https://www.stm-publishing.com/springer-nature-expands-ai-driven-digital-editing-services-to-books-authors-and-editors-for-free%ef%bf%bc/)
- AJE's own blog frames AI as "help or threat" and positions AI digital editing as the foundational step before professional editing — [AJE blog](https://blog.aje.com/en/ai-help-or-threaten-aje-editing-services)
- Editage (Cactus) says it has supported 5M+ researchers in 191 countries and offers AI-assisted language services (company claim) — [EurekAlert release](https://www.eurekalert.org/news-releases/1105295)
- Enago (Crimson) positions AI "as an assistant, not an authority". Its "Responsible AI Movement" content promotes human oversight. Sister product Trinka covers the AI tier — [Enago](https://www.enago.com/responsible-ai-movement/resources/human-oversight-in-ai-assisted-research)
- Labor-market evidence (HKU, 2023, online freelance platforms): ChatGPT reduced demand for human content-generation and editing services, concentrated in writing services, with higher-priced services hit harder; another specification found no significant effect on editing — [HKU repository](https://repository.hku.hk/handle/10722/343822)
- Market size estimates (low-quality market-research source): the language editing services market is about USD 2.13B in 2025, projected at USD 3.8B by 2035. Key players listed are Editage, Enago, AJE and Cactus — [WiseGuy Reports](https://www.wiseguyreports.com/reports/language-editing-service-market)
- Editors' association commentary: human review is still needed for technical accuracy, where AI struggles; multilingual authors have become more relaxed about AI in writing — [Editors Canada blog](https://blog.editors.ca/the-effects-of-ai-on-academic-editing/)

### Inferences
- The human-editing value proposition is shifting from "fix English" (commoditized by LLMs) to "publication success" services: journal selection, response-to-reviewer letters, presubmission peer review, figure preparation and integrity pre-checks.
- Publisher-owned or affiliated editing (AJE / Springer Nature) can bundle AI editing for free inside submission flows. This squeezes independent editing firms on price.

### Gaps
- No company-level revenue, order volume or price-change data for Editage, AJE or Enago in 2024–2026 was found. A credible measure of AI's actual effect on demand is missing.
- Current per-word prices for human editing at each firm were not collected.

## 4. Submission and publishing workflow (journal finders, formatting, preprints, submission systems, predatory-journal checks)

### Takeaway
Submission infrastructure is consolidating and adding AI screening layers. Editorial Manager (Aries, an Elsevier company) and ScholarOne (sold by Clarivate to Silverchair, closed Nov 2024) dominate. Both now plug in third-party AI checks (Paperpal, Integra EditorialPilot, Imagetwin). Publisher journal finders drive large submission volumes; Springer Nature reports more than 500K submissions started via its Journal Finder in 2025. Preprint servers are tightening rules against LLM-generated spam, e.g. arXiv CS's Oct 2025 ban on unreviewed review and position papers.

### Cited Findings
**Journal finders and transfer**
- Springer Nature 2025 figures: 500K+ submissions initiated via Journal Finder; its Journal Transfer Recommender made 500K+ transfer suggestions (+40% vs 2024); 1.5M+ papers were supported by AI-assisted processes; about 60 AI tools are used across screening, editorial evaluation, author retention and integrity. It expects 25% more use of these tools in 2026 — [Research Information](https://www.researchinformation.info/news/springer-nature-expands-use-of-ai-across-publishing-workflows)
- Elsevier JournalFinder uses Scopus and the Elsevier Fingerprint Engine to match a title or abstract to Elsevier journals and shows impact, speed and reach metrics. It launched in 2013; no 2025–2026 update was found — [Elsevier Connect](https://www.elsevier.com/connect/whats-the-best-journal-for-my-paper-new-tool-can-help); [Elsevier support](https://www.elsevier.support/publishing/answer/how-can-i-find-the-right-journal-for-my-paper-in-journal-finder)
- Cabells CompassAI (beta, July 2025) is an AI journal-matching tool built on the Journalytics and Predatory Reports databases. Predatory Reports lists 19,000+ journals (subscription) — [UKSG eNews](https://www.uksg.org/newsletter/uksg-enews-592/cabells-launches-beta-of-compassai-high-powered-journal-matching-tool-for-authors/); [Research Information](https://www.researchinformation.info/news/cabells-launches-journal-matching-tool-for-authors/)
- Trinka includes a Journal Finder on all plans — [Trinka pricing](https://www.trinka.ai/pricing)

**Predatory and hijacked journal checks**
- Think. Check. Submit. is a non-AI checklist initiative run by DOAJ, INASP, ISSN, LIBER, OASPA, STM and UKSG, with checklists for journals and for books. It was still promoted by MDPI in Feb 2026 — [MDPI blog, 25 Feb 2026](https://blog.mdpi.com/2026/02/25/think-check-submit/)
- Other free checks libraries recommend: the archived Beall's List, predatoryjournals.org and the Retraction Watch Hijacked Journal Checker — [Zayed University LibGuide](https://zu.libguides.com/predatory-publishing/tools-and-checklists); [FAPESP Pesquisa](https://revistapesquisa.fapesp.br/en/how-to-avoid-predatory-journals/)

**Submission systems**
- ScholarOne: Silverchair acquired ScholarOne Manuscripts and Conferences from Clarivate (deal closed 12 Nov 2024; single-source claim) — [CASRAI comparison](https://casrai.org/compare/editorial-manager-vs-scholarone-vs-ojs). Silverchair's 2026 plan includes an optional "Editor AI Console" (AI manuscript analysis, piloted with 20+ publishers and released iteratively through 2026) and a free "Editor Gateway" dashboard — [Silverchair, Editor AI Console](https://www.silverchair.com/ai-lab/editor-ai-console/); [Silverchair 2026 roadmap post](https://www.silverchair.com/news/tag/2026/)
- Integra's EditorialPilot is being integrated with ScholarOne for automated quality and integrity checks (June 2026). Imagetwin has integrated with ScholarOne and partnered with Integra (Aug 2025) — [Silverchair news](https://www.silverchair.com/news/tag/integra/); [Silverchair–Imagetwin](https://www.silverchair.com/news/imagetwin-parnters-with-silverchair/); [Integra](https://integranxt.com/?p=36335)
- Editorial Manager (Aries Systems, an Elsevier company) integrates Paperpal (Cactus) for author-side language and technical checks and earlier UNSILO Technical Checks. It has had a Clarivate Reviewer Locator integration since 2021 — [Aries–Cactus](https://cactusglobal.com/media-center/aries-systems-and-cactus-partner-to-simplify-research-writing-and-editing-through-paperpal/); [STM Publishing News](https://www.stm-publishing.com/aries-systems-and-clarivate-partner-to-connect-web-of-science-reviewer-locator-with-editorial-manager/). No 2025–2026 Aries AI announcement was found.
- Kriyadocs joined with Imagetwin for image screening — [Kriyadocs](https://www.kriyadocs.com/news/promoting-research-integrity-at-scale-kriyadocs-joins-forces-with-imagetwin-for-advanced-image-screening)

**Formatting**
- SciSpace (Typeset) offers journal formatting help inside its agent and writer; Paperpal's Submission Readiness Checker runs 30+ journal-requirement checks — [Product Hunt, SciSpace Agent](https://www.producthunt.com/p/typeset/scispace-agent); [Manusights](https://manusights.com/blog/paperpal-review-2026)

**Preprint servers**
- arXiv (31 Oct 2025): its CS category no longer accepts review, survey or position papers unless they have documented successful peer review (journal reference/DOI; workshop reviews do not count). The reason given was a flood of LLM-assisted surveys that moderators could not vet. cs.CY and physics.soc-ph are exempt, and other sections may follow. Critics say it hurts early-career and ethics/governance researchers — [Decrypt](https://decrypt.co/347196/arxiv-blocks-ai-generated-survey-papers-flood-trashy-submissions); [Yahoo News](https://www.yahoo.com/news/articles/arxiv-blocks-ai-generated-survey-201452928.html)
- A Jan 2026 analysis estimates LLM-generated share in arXiv CS at 21.4% for review papers vs 14.0% for non-review papers, but non-review LLM papers are about 6 times more numerous in absolute terms, so the review-only ban may not address the core issue — [arXiv 2601.17036](https://arxiv.org/html/2601.17036)

### Inferences
- The submission system is becoming a "checkpoint marketplace". Editorial Manager and ScholarOne act as platforms where third-party AI checks (language, image, paper-mill, reference) plug in. Vendors win by being embedded at submission, not by direct author sales.
- Author-side "presubmission readiness" (format, references, disclosures, integrity self-check) is a growing product slot between writing tools and journal systems. It is the natural bridge for end-to-end platforms.
- Preprint gatekeeping is tightening, which raises the value of evidence of provenance (data/code links, review history).

### Gaps
- No current market-share data for Editorial Manager vs ScholarOne vs OJS vs others was found.
- No details were found on the current Springer Nature Journal Suggester UI, the JANE (Journal/Author Name Estimator) status, or SciSpace formatter template counts and pricing.
- No bioRxiv/medRxiv 2025–2026 AI policy or AI-review pilot details were confirmed in this session.
- The Cabells CompassAI post-beta status and pricing are unknown.

## 5. Research integrity tools and publisher/journal generative-AI policies

### Takeaway
Integrity screening is now standard at large publishers: similarity checking (iThenticate 2.0 with a paid AI-writing add-on), image forensics (Proofig, Imagetwin, Springer Nature SnappShot), paper-mill and tortured-phrase detection (STM Integrity Hub, Clear Skies, Problematic Paper Screener, Springer Nature Geppetto) and new reference-validity checks (Springer Nature irrelevant-reference checker, GPTZero hallucination check). Detection of AI-generated text and images remains unreliable. Policy consensus: AI cannot be an author; disclosure is required for substantive use; generative AI images are mostly banned; reviewers must not upload manuscripts to public AI tools.

### Cited Findings
**Similarity and AI-writing detection**
- iThenticate 2.0 (Turnitin) has a new interface plus an AI-writing indicator (flags ChatGPT-like or AI-paraphrased text). AI detection is a paid add-on — [Turnitin blog](https://www.turnitin.com.au/blog/ithenticate-2-0-advancing-research-integrity-with-ai-writing-detection). Turnitin also has AI paraphrasing detection (English only) — [Turnitin press](https://in.turnitin.com/press/turnitin-new-ai-paraphrasing-detection-feature)
- The University of Palermo added iThenticate AI detection from June 2026 (English and Spanish only) and warns results are not proof of misuse — [UniPa](https://www.unipa.it/biblioteche/Turnitin-iThenticate-nuova-funzionalit-AI-Detection-per-i-testi-in-inglese-e-spagnolo/). CSIC (Spain) migrated to the new iThenticate 2.0 platform on 12 Dec 2025 — [CSIC](https://bibliotecas.csic.es/en/iThenticate.html)
- No independent 2025–2026 accuracy evaluation of iThenticate AI detection was found. Turnitin cites Gao et al. (2022): human reviewers identified only 68% of AI-generated abstracts — [Turnitin blog](https://www.turnitin.com.au/blog/ithenticate-2-0-advancing-research-integrity-with-ai-writing-detection)

**Hallucinated references (a new integrity category)**
- GPTZero found 100+ confirmed hallucinated citations in 51–53 of 4,841 accepted NeurIPS 2025 papers, each flagged citation manually verified. It also found 50+ hallucinated citations in ICLR 2026 submissions that 3–5 reviewers per paper had missed. ICLR reportedly hired GPTZero to check future submissions. NeurIPS and ICLR treat hallucinated citations as grounds for rejection or retraction — [Fortune, 21 Jan 2026](https://www.fortune.com/2026/01/21/neurips-ai-conferences-research-papers-hallucinations); [GPTZero](https://gptzero.me/news/neurips/); [The Decoder](https://the-decoder.com/over-100-fake-citations-slip-through-peer-review-at-top-ai-conference/)
- Springer Nature's in-house irrelevant-reference checker runs across most journals and books and flags submissions with multiple irrelevant references for manual integrity review (launched about Apr 2025, ten months after Geppetto and SnappShot) — [Springer Nature press release](https://group.springernature.com/br/group/media/press-releases/new-research-integrity-ai-tool/27769148)

**Image integrity**
- Proofig AI: MDPI signed a multi-year deal; Springer Nature, Taylor & Francis, SAGE, RSC and AACR are listed as users; all six Science family journals adopted it — [ALPSP/MDPI](https://www.alpsp.org/news-publications/industry-news/mdpi-and-proofig-ai-partnership-strengthens-research-integrity-in-biomedical-publishing/); [Lab Manager](https://www.labmanager.com/science-journals-adopt-proofig-software-31601). In 2026 Proofig launched "Octym", a full-manuscript review with 26 checks (references via RefGuard, statistics, methods, metadata, images) and claims 98% detection on AI-generated microscopy images (vendor claim) — [Proofig](https://proofig.com); [Octym blog](https://octym.proofig.com/blog/ai-generated-figures-in-science)
- Imagetwin: integrated with ScholarOne, Integra EditorialPilot and Kriyadocs; ASM pilot — [Silverchair](https://www.silverchair.com/news/imagetwin-parnters-with-silverchair/); [CASRAI](https://www.casrai.org/news/ai-image-integrity-screening-mdpi-asm-adoption)
- Independent caution (THE, Aug 2026): Elisabeth Bik says Imagetwin and Proofig "have trouble" detecting AI-generated images, and they should not be seen as a "universal truth machine" — [Times Higher Education](https://timeshighereducation.com/news/new-tools-help-detect-fraudulent-images-scientific-papers)
- No acquisition between Proofig and Imagetwin was found; both remain independent.

**Paper mills**
- STM Integrity Hub: shared screening platform. As of a Dec 2025 Science Editor report, it had about 40 publishers, 125K+ papers screened per month and about 1,000 suspected paper-mill submissions flagged per month (secondary source). Springer Nature donated Geppetto (AI-generated text and tortured phrases) in Apr 2025; Clear Skies' Papermill Alarm is also part of the Hub — [CASRAI](https://casrai.org/news/paper-mills-fabricated-research-stm-integrity-hub-cope-detection)
- The Problematic Paper Screener (Cabanac & Labbé) has flagged 14,000+ papers for tortured phrases. The Retraction Watch database passed 60,000 entries in 2025. Hindawi/Wiley retracted 11,000+ papers in 2023–24. COPE+STM run United2Act (since 2023); COPE's 2025 retraction guidance update covers batch paper-mill retractions — [CASRAI](https://casrai.org/news/paper-mills-tortured-phrases-integrity-crisis-2026) (secondary; verify against originals)
- Springer Nature integrity tools flagged about 25,000 papers in 2025 (image manipulation, fabricated text, fake references) — [Research Information](https://www.researchinformation.info/news/springer-nature-expands-use-of-ai-across-publishing-workflows)

**Policies on generative AI**
- Consensus across Elsevier, Springer Nature, Wiley, T&F and SAGE: generative AI cannot be an author; AI use is permitted with disclosure. Elsevier requires a declaration section before the references and allows AI-assisted drafting if disclosed. Nature bans AI-generated images except when AI is the subject of the research. Elsevier and Springer Nature nearly fully ban generative AI image creation or alteration. Reviewers must not upload manuscripts to generative AI tools (Elsevier, NIH) — [CASRAI Elsevier guide](https://casrai.org/guides/elsevier-generative-ai-authorship-policy); [Enago publisher policy roundup](https://www.enago.com/responsible-ai-movement/resources/publisher-ai-policies-disclosure-rules-authors/); [Thesify 2026 guide](https://www.thesify.ai/blog/ai-policies-academic-publishing-2026)
- Elsevier policy update date conflicts: Sept 2025 vs June 2026 (renamed declaration) — [CASRAI](https://casrai.org/genai-disclosure-scholarly-authorship-2026); unresolved.
- Science (AAAS) relaxed its initial strict ban in Nov 2023 (AI use allowed with disclosure); older commentary is outdated — [CASRAI summary](https://casrai.org/genai-disclosure-scholarly-authorship-2026)
- Peer review: Elsevier prohibits AI in peer review, while Springer Nature and Wiley allow limited use with disclosure. Among the top 100 medical journals, 46% prohibit AI in peer review, 32% allow limited use and 22% give no guidance; 91% prohibit uploading manuscripts to AI — [arXiv 2507.06185](https://arxiv.org/abs/2507.06185v1)
- Hidden prompt injection (July 2025): Nikkei found hidden "positive review only" prompts aimed at LLM reviewers in 17 arXiv preprints, mostly CS. An arXiv analysis calls it a new form of misconduct — [arXiv 2507.06185](https://arxiv.org/pdf/2507.06185)
- ICMJE: chatbots and AI tools cannot be authors. Secondary sources say the Jan 2026 revision added a dedicated AI section (Section V); dates are inconsistent across sources (Apr 2025 / Jan 2026) — [Enago Life Sciences on ICMJE 2026](https://lifesciences.enago.com/blogs/key-changes-and-implications-for-medical-communication-and-publishing); [Enago Academy ICMJE 2025](https://www.enago.com/academy/icmje-updates-2025-a-new-era-for-ethical-research-publishing/)
- COPE position statement (2023): AI cannot be an author because it cannot be accountable; authors must be transparent about AI use — [CASRAI](https://casrai.org/guides/can-ai-be-listed-as-an-author)

### Inferences
- Integrity screening is moving from text similarity toward multi-signal manuscript forensics (images, references, statistics, metadata, provenance). Proofig's Octym and Silverchair's Editor AI Console show vendors converging on "whole-manuscript AI review".
- Because AI-text detection is unreliable, the industry trend is toward process provenance (Grammarly Authorship, Thesify Coauthor edit logs, Overleaf history) and reference validation, rather than verdicts on finished text.
- Policy convergence (disclosure required, no AI authors, no AI images, confidential peer review) creates a clear compliance feature set for writing tools: disclosure-statement generators, AI-use logs and reference verification.

### Gaps
- Primary text of the current Nature/Springer Nature, Science and Elsevier AI policy pages was not fetched in this session; details rely on secondary summaries.
- No independent false-positive rates for iThenticate AI detection or Proofig/Imagetwin AI-image detection were found.
- Imagetwin and Proofig funding and revenue were not found.
- STM Integrity Hub figures come from a secondary source (CASRAI) and should be verified against STM or Science Editor originals.

## 6. User pain points and the trend toward end-to-end "AI co-author" platforms

### Takeaway
Researchers' main pain points are hallucinated citations, uncertainty about disclosure rules, confidentiality of unpublished work, tool fragmentation (write → polish → format → check → submit across 5+ products) and false AI-detection flags. The market is responding with "AI co-author" workspaces that span drafting through submission readiness: OpenAI Prism, SciSpace Agent, Overleaf AI with Citation Reviewer, Elsevier LeapSpace Writing Coach + Claim Radar, Paperpal, and Plato, with Sakana's AI Scientist at the autonomous extreme. Accountability-preserving designs (track changes, provenance logs, grounded citations) are the defensible pattern.

### Cited Findings
- Hallucinated citations slipped past peer review at top AI venues (NeurIPS 2025: 100+ fabricated citations in about 51 accepted papers; ICLR 2026: 50+ in submissions) — [Fortune](https://www.fortune.com/2026/01/21/neurips-ai-conferences-research-papers-hallucinations); [Feedbagel/GPTZero ICLR](https://feedbagel.com/post/gptzero-hallucination-check-tool-identifies-50-citation-errors-in-iclr-2026-subm)
- Overleaf's 2026 survey: 81.6% of users use AI; 60% use it for LaTeX support. Overleaf responded with Error Assist and Dimensions-grounded citation review — [Overleaf blog](https://www.overleaf.com/blog/overleaf-ai-now-a-part-of-overleaf-plans)
- Confidentiality and data use: vendors heavily market no-training and auto-deletion (Trinka Confidential with real-time deletion and an offline checker; Overleaf with no training without consent; Elsevier Writing Coach as an "encrypted workspace") — [Trinka](https://www.trinka.ai/pricing); [Overleaf](https://www.overleaf.com/blog/overleaf-ai-now-a-part-of-overleaf-plans); [Research Information](https://www.researchinformation.info/?p=8909)
- False-positive fears: Superhuman/Grammarly markets Authorship as protection against false AI flags (a vendor claim) — [Grammarly blog](https://www.grammarly.com/blog/company/superhuman-authorship-docs/). Universities caution that AI-detection results are not proof — [UniPa](https://www.unipa.it/biblioteche/Turnitin-iThenticate-nuova-funzionalit-AI-Detection-per-i-testi-in-inglese-e-spagnolo/)
- Gap between disclosure and actual use: 28% self-reported AI writing use (Nature survey) vs. detectable LLM-style text in 13.5–22.5% of 2024 abstracts — [UNU C3](https://c3.unu.edu/blog/the-silent-revolution-how-ai-has-quietly-transformed-scientific-writing); [Fast Company](https://www.fastcompany.com/91383240/how-scientists-caught-ai-writing-their-colleagues-papers)
- Career signal: a 2026 NBER paper links AI-drafted dissertations to lower likelihood of staying in academia (correlational) — [AI Weekly](https://aiweekly.co/alerts/nber-phds-who-draft-with-ai-less-likely-to-stay-in-academia)
- End-to-end platforms:
  - OpenAI Prism (free; drafting → collaboration → submission-ready LaTeX) — [OpenAI](https://openai.com/blog/introducing-prism)
  - SciSpace Agent (drafting, journal formatting, citations, plagiarism check, AI peer-review suggestions; 150+ tools) — [Product Hunt](https://www.producthunt.com/p/typeset/scispace-agent)
  - Plato (multi-agent: data → analysis → LaTeX manuscript → AI reviewer-panel revision loop; launched 22 May 2026) — [Product Hunt](https://www.producthunt.com/products/plato-autonomous-scientific-research/launches/plato-autonomous-scientific-research)
  - Thesify Coauthor (provenance-tagged track changes) — [Thesify](https://www.thesify.ai/coauthor)
  - Sakana AI Scientist (idea → code → experiments → paper; described in a Nature paper, Mar 2026) — [Pebblous summary](https://blog.pebblous.ai/report/ai-science-new-era/en/)
- As of Apr 2026, no AI-solo-authored paper had been published in a major peer-reviewed journal. A niche journal (JAIGP) lists AI as author with humans as "prompters" — [search summary of Pebblous / Thesify sources](https://blog.pebblous.ai/report/ai-science-new-era/en/)
- Peer-review strain and abuse: hidden prompts aimed at AI reviewers; arXiv CS moderators overwhelmed by LLM surveys — [arXiv 2507.06185](https://arxiv.org/pdf/2507.06185); [Decrypt](https://decrypt.co/347196/arxiv-blocks-ai-generated-survey-papers-flood-trashy-submissions)

### Inferences
- The "AI co-author" race is being fought by three types of players: (1) frontier-model owners with free distribution (OpenAI Prism; Microsoft and Google via office suites), (2) scholarly-infrastructure incumbents with proprietary corpora and workflow position (Digital Science: Overleaf + Writefull + Dimensions; Elsevier: LeapSpace + Scopus + Editorial Manager; Springer Nature: Journal Finder + AJE + integrity tools) and (3) startups with agents (SciSpace, Plato, Jenni, Thesify). Incumbents' edge is grounded citations and the submission checkpoint. Model owners' edge is model quality and price (free).
- The likely winning architecture links each claim, citation, figure and dataset in a manuscript to verifiable evidence and records who (human or AI) produced each change. That turns integrity and disclosure from post-hoc detection into built-in provenance. This mirrors Strata's "work connected to evidence" thesis and suggests a transferable design pattern (immutable snapshots, provenance-tagged events, gate checks before submission).
- The remaining whitespace is cross-tool continuity: no single product yet spans collaborative drafting, language polishing, journal-specific formatting, integrity self-checks, disclosure generation and submission handoff to Editorial Manager/ScholarOne with a shared audit trail.

### Gaps
- No systematic researcher-sentiment data (Reddit, forums, G2 reviews) was collected in this session. Pain points are inferred from incidents, vendor positioning and surveys.
- No adoption metrics were found for Plato, Thesify Coauthor or SciSpace Agent, nor any independent evidence that end-to-end platforms improve acceptance rates.
- The Sakana AI Scientist Nature paper (Mar 2026) was cited only via a secondary summary and not verified against the primary source.
