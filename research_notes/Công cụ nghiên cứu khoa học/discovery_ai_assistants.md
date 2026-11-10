# Literature discovery and AI research-assistant tools for academic researchers (state as of November 2026)

Scope: tools that help researchers find, screen, read and synthesise scientific literature. Reference managers and writing/editing tools are excluded. Research was done on 2026-11-08. Many figures come from secondary comparison blogs and aggregators (fast.io, wetheflywheel, paperguide, CASRAI, PitchBook, Tracxn). Primary sources are marked where available, and conflicts are noted inline.

## 1. Which are the main players, and how are they positioned?

### Takeaway
The segment falls into five groups. (a) Free general academic indexes and search: Google Scholar (now with the AI "Scholar Labs"), Semantic Scholar/Ai2 Asta, and OpenAlex as open infrastructure. (b) AI-native "answer engines" and systematic-review assistants: Elicit, Consensus, Undermind, SciSpace, scite. (c) Citation-graph discovery tools: Litmaps (which now owns ResearchRabbit) and Connected Papers. (d) Publisher and index-owned AI layers: Scopus AI (Elsevier), Web of Science Research Assistant (Clarivate), Dimensions AI (Digital Science). (e) General-purpose LLM "deep research" agents (OpenAI, Google Gemini, Anthropic Claude, Perplexity) plus "AI scientist" newcomers such as Edison Scientific's Kosmos.

### Cited Findings

**Google Scholar / Scholar Labs**
- Google launched Scholar Labs on 18 Nov 2025 as an experimental AI search feature inside Google Scholar. It breaks a question into topics and relationships, searches Scholar for each, evaluates the results and explains how each paper addresses the question. — [Google blog](https://blog.google/outreach-initiatives/education/google-scholar-labs/); [Neowin](https://www.neowin.net/news/google-scholar-labs-uses-ai-to-give-research-paper-summaries-and-answer-questions/)
- At launch it was open only to logged-in users, in English, with limited access and a waitlist. — [YourStory](https://yourstory.com/ai-story/scholar-labs-ai-powered-scholar-search-google)
- The Verge's hands-on test found it lacks filters for common quality metrics (for example, ways to separate stronger studies from weaker ones). — [The Verge via scour.ing](https://scour.ing/p/https://www.theverge.com/news/823213/google-scholar-labs-ai-search)
- Aaron Tay (SMU Libraries) describes it as a slower "Deep Search" tool that ranks and explains papers, not a tool that writes synthesised reports. — [SMU Libraries](https://library.smu.edu.sg/topics-insights/google-scholar-labs-google-notebooklm-enhancements)

**Semantic Scholar / Ai2 Asta**
- In Aug 2025, Ai2 launched Asta, an open agentic ecosystem for science with three parts: Asta agents (discovery, synthesis, analysis), AstaBench (benchmarks) and Asta Resources (tools, baseline agents, APIs). The agents and the evaluation framework are open source. — [GeekWire](https://www.geekwire.com/2025/an-open-source-ai-sidekick-for-scientists-ai2s-new-asta-agent-platform-aims-to-spark-big-discoveries/); [HPCwire/AIwire, 27 Aug 2025](https://www.hpcwire.com/aiwire/2025/08/27/ai2-launches-asta-an-open-agentic-ecosystem-for-science/); [TechTarget](https://www.techtarget.com/searchenterpriseai/news/366630001/Ai2s-agentic-open-source-AI-platform-aids-scientific-research)
- Asta grew out of Semantic Scholar. Its agents reach the corpus through a "Scientific Corpus Tool" that extends the Semantic Scholar API. The former Paper Finder became Asta "Find Papers", and the former Scholar QA became the literature-summary feature. — [Ai2 AI for science](https://allenai.org/ai-for-science); [TAMUSA LibGuide](https://libguides.tamusa.edu/AI_for_lit_research/web_tools)
- A June 2026 arXiv paper analyses the citation system of the Asta Scholarly Research Assistant. — [arXiv 2606.08301](https://arxiv.org/pdf/2606.08301)

**OpenAlex (OurResearch, nonprofit)**
- One profile describes OpenAlex as giving away about 324 million papers for free, run by a nonprofit spending about $4.2M a year. This is a secondary blog figure. — [jwatte.com](https://jwatte.com/blog/openalex-open-index-of-research/)
- The January 2026 roadmap reported the "Walden" backend rewrite as done. A February 2026 post put Walden in beta via `data-version=2`. — [CASRAI roadmap](https://casrai.org/news/openalex-2026-roadmap-walden-awards-pricing); [OpenAlex blog](https://blog.openalex.org/author/jason)
- OpenAlex is the underlying corpus for several AI tools. Consensus reportedly indexes about 220M records drawn mainly from Semantic Scholar and OpenAlex. — [WeTheFlywheel, 5 Nov 2026](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/)

**Elicit**
- Corpus: 138M+ papers (stated on the official pricing page), plus 500K+ clinical trials per a comparison site. — [Elicit pricing](https://elicit.com/pricing); [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/)
- 2026 launches, per a comparison verified to 31 Oct 2026: API (Mar 2026), PRISMA 2020 systematic-review workflow (May 2026), MCP server (Jul 2026), standalone Research Agent (Aug 2026), "Routines" for scheduled evidence monitoring (Sep 2026). — [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/)
- Positioning: systematic reviews and evidence synthesis, with screening (5,000 papers on Pro, 40,000 on Enterprise), extraction tables and reports that extract from up to 135 or 200 sources. — [Elicit pricing](https://elicit.com/pricing)

**Consensus**
- An answer engine over peer-reviewed literature. It offers cited summaries, a "Consensus Meter" for yes/no questions and "Deep Search" reports, and reportedly provides an MCP server on paid plans. — [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/)

**Undermind** (Y Combinator S24, launched Aug 2024)
- An agentic "deep search" that reviews thousands of papers per query, averaging about 2.5 minutes per run. It covers open-access full texts and user uploads, offers topic monitoring, and provides an MCP server plus add-ons for ChatGPT and Claude. — [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/)

**scite** (owned by Research Solutions)
- "Smart Citations" classify citing statements as supporting, contrasting or mentioning. It is positioned as a citation-context tool, not a systematic-review search engine. — [arXiv/medRxiv summary via search](https://arxiv.org/html/2605.10125v1); [Ponder](https://ponder.ing/blog/scite-alternatives)
- Research Solutions acquired scite. PitchBook lists the deal at 1 Dec 2023 with a deal amount of about $20.9M. — [PitchBook](https://pitchbook.com/profiles/company/229089-79); [CB Insights](https://www.cbinsights.com/company/scite/financials)

**SciSpace** (formerly Typeset, India)
- An all-in-one tool for "chat with PDF", literature review and an agent. It publishes its own comparison pages against Connected Papers and others. — [SciSpace compare page](https://scispace.com/compare/connected-papers)

**Litmaps + ResearchRabbit** (Wellington, NZ)
- Litmaps acquired ResearchRabbit, announced on 8 May 2025. The deal was funded by a raise of about US$1M; one report says the first close, led by Scholarly Angels, was about $406k. Litmaps said the combined user base would exceed 2 million. — [IT Brief NZ](https://itbrief.co.nz/story/litmaps-acquires-researchrabbit-raises-1-million-for-ai); [NBR](https://www.nbr.co.nz/deals/litmaps-closes-series-a-round-purchases-us-rival/); [eCommerceNews NZ](https://ecommercenews.co.nz/story/litmaps-secures-nzd-1-4-million-to-drive-global-platform-growth)
- ResearchRabbit kept its brand and relaunched on 30 Oct 2025 with a revamped iterative-chaining interface and a new paid tier. The free tier remains. — [Aaron Tay substack](https://aarontay.substack.com/p/researchrabbits-2025-revamp-iterative); [aiwiki](https://aiwiki.ai/wiki/researchrabbit)
- Litmaps "Monitor" sends new-paper alerts (monthly for free users, weekly or monthly for Pro). — [Effortless Academic](https://effortlessacademic.com/litmaps-vs-researchrabbit-vs-connected-papers-the-best-literature-review-tool-in-2025/)

**Connected Papers**
- A graph of similar papers (co-citation and bibliographic coupling) built from a seed paper. Free for up to 5 graphs per month. — [paperguide](https://paperguide.ai/blog/connected-papers-vs-litmaps/)

**Scopus AI (Elsevier)**
- Turns natural-language queries into Boolean Scopus searches and responds only in English (per one review). A "Deep Research" agentic mode builds a research plan, searches Scopus and delivers a downloadable report. Aalto University dates the Deep Research mode to Aug 2025. — [CASRAI guide](https://casrai.org/guides/scopus-ai); [Aalto University](https://www.aalto.fi/en/news/artificial-intelligence-tools-to-support-information-retrieval)
- Offered to institutions that already subscribe to Scopus. For example, it is available to the University of Helsinki community together with WoS Research Assistant. — [Univ. Helsinki](https://www.helsinki.fi/en/helsinki-university-library/follow-news-0/web-science-research-assistant-and-scopus-ai-available-university-helsinki-community)

**Web of Science Research Assistant (Clarivate)**
- Clarivate describes it as "fully agentic" behind one conversational entry point, with agentic literature-review guidance. It shows the exact structured query as it would appear in Advanced Search, so searches can be documented and reproduced. — [Clarivate blog](https://clarivate.com/academia-government/blog/a-more-transparent-connected-experience-in-web-of-science-research-assistant/); [Clarivate product page](https://clarivate.com/academia-government/scientific-and-academic-research/research-discovery-and-referencing/web-of-science/web-of-science-research-assistant/)
- A 2026 Katina review (cited via search snippet) says Web of Science does not currently expose an MCP server, though Clarivate has announced plans to connect Primo to LLMs. — [Katina Magazine 2026](https://katinamagazine.org/content/article/resource-advisor/2026/how-is-ai-transforming-academic-search) (page returned 403 on fetch; claim taken from the search-result summary)

**Dimensions (Digital Science)**
- Dimensions Research GPT launched in Feb 2024 as a ChatGPT custom GPT. The free version is grounded in open-access content; the Enterprise version uses all Dimensions content types. It was preceded by a closed-beta "Dimensions AI Assistant". — [Dimensions news](https://www.dimensions.ai/news/introducing-dimensions-research-gpt-and-dimensions-research-gpt-enterprise); [Infodocket, 28 Feb 2024](https://www.infodocket.com/2024/02/28/digital-science-announces-launch-of-dimensions-research-gpt-available-to-chatgpt-plus-and-enterprise-subscribers/); [Dimensions AI Assistant blog](https://www.dimensions.ai/blog/powering-research-with-dimensions-ai-assistant)
- A secondary source says Digital Science opened an Early Adopter Program for its AI platform in July 2026 with founding-partner terms for institutions. This is unconfirmed by a primary source. — [CASRAI Dimensions guide](https://casrai.org/guides/dimensions-ai)

**Perplexity**
- On 8 May 2025, Wiley became Perplexity's first education partner. Institutions with Perplexity Enterprise Pro can search their purchased Wiley collections alongside live web results, with citations. — [Wiley press release](https://newsroom.wiley.com/press-releases/press-release-details/2025/Wiley-and-Perplexity-Announce-New-AI-Search-Partnership/default.aspx); [BusinessWire](https://www.businesswire.com/news/home/20250508857307/en/wiley-and-perplexity-announce-new-ai-search-partnership)
- Library and educator guides describe an "Academic" focus mode that restricts search to scholarly sources such as PubMed and journals. I found no official Perplexity documentation of how it works. — [UF Library FAQ](https://answers.businesslibrary.uflib.ufl.edu/genai/faq/416377); [Educators Technology, Feb 2026](https://www.educatorstechnology.com/2026/02/perplexity-ai-for-research.html)

**General LLM deep-research agents (OpenAI, Google, Anthropic)**
- These are web-wide agents, not scholarly indexes. Their use for academic literature is assessed in Section 3 (citation accuracy). — [arXiv 2604.03173](https://arxiv.org/html/2604.03173v1)

**Notable newcomers (2025–2026)**
- **Edison Scientific (Kosmos):** a for-profit spun out of the nonprofit FutureHouse in Nov 2025. Kosmos is an autonomous "AI Scientist" that runs for about 12 hours, iterating over data analysis, literature search and hypothesis generation. — [Bloomberg, 18 Dec 2025](https://www.bloomberg.com/news/articles/2025-12-18/ai-startup-edison-raises-70-million-to-speed-up-scientific-research); [TFN](https://techfundingnews.com/edison-raises-70m-ai-scientist-platform/)
- On 24 Sep 2026, Edison signed a subscription agreement with Springer Nature that brings licensed content from 60 Nature Portfolio journals into Kosmos. — [Yahoo Finance](https://finance.yahoo.com/technology/ai/articles/edison-scientific-announces-agreement-springer-120000986.html)
- **Ai2 Asta** (Aug 2025) and **Google Scholar Labs** (Nov 2025) are the large new entrants (see above). **Undermind** (YC S24) is the notable startup newcomer.

### Inferences
- The incumbent free index (Google Scholar) and the open index (Semantic Scholar/Ai2) both moved into agentic "deep search" in 2025. This narrows the gap that paid startups like Undermind and Elicit exploited in 2023–24.
- Publisher and index owners (Elsevier, Clarivate, Digital Science) build AI on top of their curated, licensed indexes and sell it through existing institutional subscriptions. AI-native startups mostly build on open corpora (Semantic Scholar, OpenAlex) plus open-access full text.

### Gaps
- I found no 2026 primary source for Semantic Scholar's corpus size or user numbers, or for Google Scholar usage figures.
- Current SciSpace and scite product changes in 2025–26 were not verified from primary sources.
- I found no source on alphaXiv, Paperguide, Moonlight or other smaller 2025–26 newcomers.
- I found no primary source for the 2026 feature set of OpenAI Deep Research, Gemini Deep Research or Claude Research specific to scholarly sources (for example, publisher licensing deals).

## 2. Pricing models and published user / revenue / funding figures

### Takeaway
The dominant model is freemium per seat at about US$10–20/month for individuals (Consensus, Undermind, SciSpace, scite, Litmaps, ResearchRabbit, Connected Papers). Elicit has moved upmarket ($49 and $229/user/month for systematic-review and team tiers, plus custom Enterprise). Publisher AI (Scopus AI, WoS RA, Dimensions) is sold as an add-on to institutional licences. Funding is modest except for Consensus ($30M, May 2026), Elicit ($22M Series A, 2025) and Edison ($70M seed, Dec 2025). OpenAlex moved from fully free to usage-based API pricing in Feb 2026.

### Cited Findings

**Elicit**
- Official pricing page, Nov 2026:
  - Basic: free, with unlimited search over 138M papers, unlimited summaries and full-text chat, and limited Research Agent and Reports.
  - Pro: $49/user/month billed annually ($588/yr), with systematic review (5,000 papers screened), Routines and API.
  - "Plus/Scale": $229/user/month billed annually ($2,748/yr), with 5× usage, figure extraction, real-time collaboration and an admin panel.
  - Enterprise: custom, with 40,000-paper screening, SSO/SAML, single-tenancy, no training on customer data and unlimited API.
  - Source: [Elicit pricing](https://elicit.com/pricing)
- Conflict: a comparison verified to 31 Oct 2026 lists "Plus at $11/user/month annual" and notes conflicting Pro and Scale figures on the pricing page. — [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/)
- Funding: $22M Series A in early 2025, reportedly led by Spark Capital and Footwork, for $31M total raised. These are secondary sources. Tracxn still shows only the $9M 2023 seed. — [fast.io](https://fast.io/resources/elicit-ai-review-2026/); [AI Agent Index](https://theaiagentindex.com/agents/elicit); [Tracxn](https://tracxn.com/d/companies/elicit/__9VbG6quZp4xzlmOdMKNaOmNxZrbnALRLwe_KkRRVc6w)

**Consensus**
- Funding: $11.5M Series A led by Union Square Ventures (Jul 2024), and a $30M round led by GreatPoint Ventures (May 2026). The comparison site warns its link slug reads "300m", so the amount should be verified. — [Katina 2026 via search](https://katinamagazine.org/content/article/resource-advisor/2026/how-is-ai-transforming-academic-search); [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/)
- Users: "2.5 million monthly active users", stated with the May 2026 round. — [Katina 2026 via search](https://katinamagazine.org/content/article/resource-advisor/2026/how-is-ai-transforming-academic-search)
  - The official pricing page (Nov 2026) instead says "Over 5 million researchers, students, and clinicians". This is probably cumulative or registered users rather than MAU. — [Consensus pricing](https://consensus.app/pricing/)
- Pricing: the official page lists "Individual" and "Team and Enterprise" plans with a monthly/annual toggle but shows no prices. A third party lists Pro at about $15/month, and Basic is free with unlimited search. — [Consensus pricing](https://consensus.app/pricing/); [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/)

**Undermind**
- Free plan with rate limits. Pro at $16/month billed annually. Seed-stage, no disclosed round size. — [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/)

**SciSpace**
- Premium price conflicts: about $20/month in one source, $12/month annual in another. — [paperguide](https://paperguide.ai/blog/ai-tools-for-literature-review/); [Ponder](https://ponder.ing/blog/connected-papers-alternatives)
- Funding (aggregators, conflicting): PitchBook about $3.85M total, including $3M in Jan 2022; Caplight $1.7M.
- Revenue: Tracxn reports annual revenue below ₹10 Cr (about US$1.2M) as of 31 Mar 2025; ZoomInfo estimates $5.1M.
- Sources: [PitchBook](https://pitchbook.com/profiles/company/493664-95); [Caplight](https://www.caplight.com/company/scispace); [Tracxn](https://tracxn.com/d/companies/scispace/__BgKebNxb1UNRuwBervIPD_az8snNCAA0GA1orTBDWHw); [ZoomInfo](https://www.zoominfo.com/c/scispace-llc/436513368)

**scite**
- Individual plan about $144/yr (about $12/month annual). Pre-acquisition funding is estimated at $1.9–2.2M. Acquired by Research Solutions (PitchBook date Dec 2023, about $20.9M). No standalone revenue has been published. — [Ponder](https://ponder.ing/blog/scite-alternatives); [PitchBook](https://pitchbook.com/profiles/company/229089-79); [CB Insights](https://www.cbinsights.com/company/scite/financials)

**ResearchRabbit**
- Free tier: 50 seed articles and 1 project. "RR+" is about $10/month annual or $12.50/month monthly, with some sources citing $120/yr. It became freemium after the Oct/Nov 2025 relaunch. — [paperguide](https://paperguide.ai/blog/connected-papers-vs-researchrabbit/); [Perplexity AI Magazine](https://perplexityaimagazine.com/ai-tools/research-rabbit-ai-guide/)

**Litmaps**
- Free tier: 2 Litmaps in total, with 20 inputs and 100 articles per map. Pro adds weekly Monitor alerts. Litmaps plus ResearchRabbit claim over 2M users (May 2025). — [Effortless Academic](https://effortlessacademic.com/litmaps-vs-researchrabbit-vs-connected-papers-the-best-literature-review-tool-in-2025/); [IT Brief NZ](https://itbrief.co.nz/story/litmaps-acquires-researchrabbit-raises-1-million-for-ai)

**Connected Papers**
- Free for 5 graphs/month. Academic plan $6/month ($72/yr) for unlimited graphs. — [paperguide](https://paperguide.ai/blog/connected-papers-vs-litmaps/)

**Edison Scientific**
- $70M seed at a $250M valuation (Dec 2025), co-led by Spark Capital and Triatomic Capital.
- Pricing: a free academic tier, and about $200 per Kosmos run for power and enterprise users (per one blog).
- Sources: [Bloomberg](https://www.bloomberg.com/news/articles/2025-12-18/ai-startup-edison-raises-70-million-to-speed-up-scientific-research); [rywalker.com](https://rywalker.com/research/kosmos)

**OpenAlex**
- API keys are mandatory since Feb 2026. Each key gets $1/day of free usage, versus about $0.10/day without a key.
- Reported per-call rates: about $0.0001 per list/filter call, $0.001 per search, $0.01 per full-text PDF/XML download. Single ID/DOI lookups are free.
- Institutional tiers of $5k and $20k/year.
- Launch-date conflict: 13 Feb vs 24 Feb 2026 (official blog post dated 24 Feb).
- Sources: [OpenAlex blog](https://blog.openalex.org/author/jason); [CASRAI](https://casrai.org/news/openalex-api-keys-mandatory-usage-based-pricing-2026); [OpenAlex users group](https://groups.google.com/g/openalex-community/c/aayT8F_EKJA)

**Scopus AI / WoS Research Assistant**
- Distributed to institutional subscribers. Universities such as Helsinki and Aalto run trials and rollouts, and Aalto asked users for feedback on both tools. — [Univ. Helsinki](https://www.helsinki.fi/en/helsinki-university-library/follow-news-0/web-science-research-assistant-and-scopus-ai-available-university-helsinki-community); [Aalto feedback](https://www.aalto.fi/en/news/feedback-requested-for-new-ai-tools-scopus-ai-and-web-of-science-research-assistant)

**Perplexity**
- Scholarly content (Wiley) is reachable through Enterprise Pro institutional licences. — [Wiley](https://newsroom.wiley.com/press-releases/press-release-details/2025/Wiley-and-Perplexity-Announce-New-AI-Search-Partnership/default.aspx)

### Inferences
- Elicit's pricing shows it moving from a consumer research assistant to an enterprise and pharma evidence-synthesis vendor. Its Enterprise features (SSO, single-tenancy, no training on data) target companies as well as universities.
- Individual-tier prices have converged around $10–20/month. Differentiation is shifting to agentic depth, MCP/API access and institutional deals rather than price.
- OpenAlex's shift to usage-based API pricing raises costs for startups that build on open data, though it remains far cheaper than licensing Scopus or WoS data.

### Gaps
- No official list prices were found for Scopus AI, WoS Research Assistant or Dimensions AI. They appear to be quote-based add-ons.
- No published revenue was found for any startup in this segment. SciSpace figures are aggregator estimates only.
- Undermind's funding amount, and Consensus's and Elicit's 2026 user counts beyond vendor claims, are unverified.
- The current price of Perplexity Enterprise Pro for education was not checked.

## 3. Differentiating capabilities

### Takeaway
Tools differentiate along five axes. (1) Citation-grounded answers with source linking: all AI-native tools. (2) Systematic-review workflows (screening, extraction, PRISMA): Elicit is the clear leader. (3) Citation context (supporting vs contrasting): unique to scite. (4) Recall-oriented agentic deep search: Undermind, Scholar Labs, Asta, Scopus AI Deep Research. (5) Transparency and reproducibility of searches: WoS RA exposes the structured query, which is attractive to librarians. Hallucination controls rest mainly on retrieval grounding over a closed corpus. Web-wide deep-research agents still fabricate a measurable share of citations.

### Cited Findings
- **Systematic reviews:**
  - Elicit Pro screens 5,000 papers per review, and Enterprise screens 40,000 papers and extracts 40 columns. Elicit claims "PRISMA-grade screening and extraction accuracy". — [Elicit pricing](https://elicit.com/pricing)
  - Elicit's self-reported figures (99.5% screening recall, 96% extraction accuracy) are not independently verified. — [search summary of thedrive.ai / Elicit claims](https://thedrive.ai/blog/elicit-vs-consensus-ai-research-tools)
- **Data extraction:** a study cited in the literature found that GenAI tools including Elicit and ChatGPT correctly extracted about 90% of required study data in systematic-review settings. — [Elicit systematic review, ResearchGate](https://www.researchgate.net/publication/410775524_Elicit_as_an_AI-Assisted_Research_Tool_A_Systematic_Review_of_Its_Performance_Applications_and_Limitations)
- **Search sensitivity (independent):**
  - Elicit's sensitivity ranged from 25.5% to 69.2%, and precision from about 27% to 46%, across four evidence-synthesis case studies. The authors concluded Elicit "did not search with high enough sensitivity to replace traditional literature searching" but can supplement it. — [medRxiv 2025 / PMC12483133](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12483133/)
  - A systematic review of Elicit studies reports an average sensitivity of 37.9% and precision of 39.6%. — [ResearchGate](https://www.researchgate.net/publication/410775524_Elicit_as_an_AI-Assisted_Research_Tool_A_Systematic_Review_of_Its_Performance_Applications_and_Limitations)
- **Recall claims (vendor):** Undermind claims 73% recall against 29–39% for frontier-model agents, on its own benchmark with no independent validation. — [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/)
- **Reproducibility:** a 2026 preprint found that Consensus scored best on reproducibility, though Jaccard overlap between repeated runs was only about 28%. The authors call literature-review AI tools "useful for exploration, risky for precision" and unsuitable for systematic reviews due to low reproducibility, limited transparency and inconsistent source quality. — [arXiv 2605.10125](https://arxiv.org/html/2605.10125v1)
- **Transparent queries:** WoS Research Assistant shows the full structured query as it would appear in Advanced Search. — [Clarivate blog](https://clarivate.com/academia-government/blog/a-more-transparent-connected-experience-in-web-of-science-research-assistant/)
- **Scopus AI:** converts natural language into Boolean queries. Deep Research produces a plan and a downloadable report. — [CASRAI](https://casrai.org/guides/scopus-ai); [Aalto](https://www.aalto.fi/en/news/artificial-intelligence-tools-to-support-information-retrieval)
- **Citation context:** scite Smart Citations classify citations as supporting, contrasting or mentioning. No head-to-head recall study of scite was found. — [Ponder](https://ponder.ing/blog/scite-alternatives)
- **Consensus Meter:** aggregates yes/no stances across papers. — [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/)
- **Hallucinations in general deep-research agents:**
  - A 2026 study found deep-research agents hallucinate URLs at higher rates than search-augmented LLMs despite producing more citations. Hallucinated-URL rates were 3–13%, and 5–18% of URLs did not resolve. — [arXiv 2604.03173](https://arxiv.org/html/2604.03173v1)
  - A secondary write-up attributes 13.3% hallucinated URLs (113 URLs/query) to Gemini 2.5 Pro Deep Research and 3.5% (41 URLs/query) to OpenAI Deep Research. This needs verification against the paper. — [search summary of arXiv 2604.03173 coverage](https://arxiv.org/html/2604.03173v1)
  - Citation quality and factual accuracy are the weakest axes for deep-research agents, with the best system reaching about 68% factual accuracy in one 2026 benchmark. — [arXiv 2605.06635](https://arxiv.org/html/2605.06635v1)
  - In a literature-discovery prompt study, Gemini was the only model to produce hallucinated references (3 across 3 runs, including a fabricated arXiv ID). Outputs varied across runs for Google, Anthropic and OpenAI tools. — [arXiv 2509.11295](https://arxiv.org/pdf/2509.11295)
  - A July 2026 study found none of five hallucinated-citation checkers reliable enough to run unsupervised. — [arXiv 2607.22693](https://arxiv.org/pdf/2607.22693)
- **Full-text access:** Elicit offers unlimited full-text chat (open-access papers and uploads). Undermind covers open-access full texts and uploads. Licensed full text is entering via publisher deals: Wiley with Perplexity (2025), Springer Nature with Edison Kosmos (Sep 2026). — [Elicit pricing](https://elicit.com/pricing); [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/); [Wiley](https://newsroom.wiley.com/press-releases/press-release-details/2025/Wiley-and-Perplexity-Announce-New-AI-Search-Partnership/default.aspx); [Yahoo Finance](https://finance.yahoo.com/technology/ai/articles/edison-scientific-announces-agreement-springer-120000986.html)
- **Interoperability:** MCP servers or API access exist for Elicit (API Mar 2026, MCP Jul 2026), Consensus (MCP on paid plans) and Undermind (MCP plus ChatGPT and Claude add-ons). WoS had no MCP server as of the 2026 Katina review. — [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/); [Katina 2026 via search](https://katinamagazine.org/content/article/resource-advisor/2026/how-is-ai-transforming-academic-search)

### Inferences
- Closed-corpus tools (Elicit, Consensus, Scopus AI, WoS RA) structurally avoid fabricated references because every citation maps to an indexed record. Their weak point is recall and coverage, not fabrication. General web deep-research agents show the opposite profile.
- Search transparency (showing the query, reproducible runs) is becoming a selling point for librarians and systematic reviewers. Incumbents like Clarivate emphasise it.
- MCP support is turning these tools into "evidence back-ends" for general assistants (ChatGPT, Claude), not only standalone destinations.

### Gaps
- No independent recall/precision evaluation was found for Consensus, Undermind, SciSpace, Scopus AI or WoS RA.
- No independent evaluation of Google Scholar Labs or Asta accuracy was found, beyond the Asta citation-system preprint.
- The per-model hallucination figures for Gemini and OpenAI come from a secondary summary. The primary paper's tables were not checked.

## 4. User complaints

### Takeaway
The recurring complaints are: low or uneven recall and poor reproducibility (not safe for systematic reviews without traditional searching); vendor accuracy claims that independent studies do not support; paywalled full text (most tools read only open-access papers or abstracts); free tiers being tightened into freemium (ResearchRabbit, Litmaps, Connected Papers, Elicit); English-only or limited language support; and missing quality filters.

### Cited Findings
- **Sensitivity and reproducibility:** independent studies find Elicit's sensitivity at about 25–69% and AI tools' reproducibility low (Jaccard about 28% at best). — [PMC12483133](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12483133/); [arXiv 2605.10125](https://arxiv.org/html/2605.10125v1)
- **Vendor claims:** Elicit's 99.5% screening-recall claim and Undermind's 73% recall claim are both self-reported. — [thedrive.ai](https://thedrive.ai/blog/elicit-vs-consensus-ai-research-tools); [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/)
- **Index quality:** Consensus mixes preprints into its index and offers less structure for formal reviews. — [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/)
- **Quality filters:** Scholar Labs lacks filters for study quality and metrics. — [The Verge via scour.ing](https://scour.ing/p/https://www.theverge.com/news/823213/google-scholar-labs-ai-search)
- **Language:** Scopus AI responds only in English (per one review). Scholar Labs launched in English only. — [CASRAI](https://casrai.org/guides/scopus-ai); [YourStory](https://yourstory.com/ai-story/scholar-labs-ai-powered-scholar-search-google)
- **Free-tier limits and cost:**
  - Litmaps Free allows 2 maps in total.
  - ResearchRabbit moved to freemium after its 2025 relaunch.
  - Connected Papers caps free use at 5 graphs/month.
  - Elicit's systematic-review features start at $49/user/month.
  - Sources: [Effortless Academic](https://effortlessacademic.com/litmaps-vs-researchrabbit-vs-connected-papers-the-best-literature-review-tool-in-2025/); [paperguide](https://paperguide.ai/blog/connected-papers-vs-researchrabbit/); [Elicit pricing](https://elicit.com/pricing)
- **Pricing transparency:** Consensus's pricing page shows no prices, and Elicit's page has shown conflicting tier figures. — [Consensus pricing](https://consensus.app/pricing/); [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/)
- **Fabricated citations:** general deep-research agents still fabricate 3–13% of URLs, and checking tools cannot catch them reliably. — [arXiv 2604.03173](https://arxiv.org/html/2604.03173v1); [CASRAI](https://casrai.org/news/hallucinated-citation-detection-tools-what-they-can-and-cannot-do-2026)

### Inferences
- The "paywall problem" is the structural limit for AI-native startups: they reason mostly over abstracts and open-access full text. Publisher deals (Wiley, Springer Nature) and publisher-owned AI (Scopus AI, ScienceDirect) compete on licensed full text.

### Gaps
- Reddit and Twitter sentiment was not sampled directly within the tool-call budget. The complaints above come from evaluations and comparison reviews, not first-hand forum threads.
- No survey data was found on researcher satisfaction or adoption rates across tools.

## 5. Where the segment is heading

### Takeaway
Three trends stand out. (1) The shift from search to agentic, multi-step research (deep research modes, scheduled monitoring "routines", AI-scientist agents) is now universal. (2) Consolidation and publisher alignment are under way: Litmaps–ResearchRabbit, Research Solutions–scite, publisher content deals with AI startups. (3) A growing split between open infrastructure (OpenAlex, Semantic Scholar/Asta, now partly monetised) and publisher-owned indexes (Scopus, WoS, Dimensions) that keep licensed full text inside their own AI layers. Tools are also becoming interoperable back-ends for general assistants via MCP.

### Cited Findings
- **Agentic everywhere:**
  - Scopus AI Deep Research (Aug 2025).
  - WoS RA "fully agentic".
  - Google Scholar Labs (Nov 2025).
  - Ai2 Asta (Aug 2025).
  - Elicit Research Agent (Aug 2026) and Routines (Sep 2026).
  - Edison Kosmos runs of about 12 hours.
  - Sources: [Aalto](https://www.aalto.fi/en/news/artificial-intelligence-tools-to-support-information-retrieval); [Clarivate](https://clarivate.com/academia-government/blog/a-more-transparent-connected-experience-in-web-of-science-research-assistant/); [Google](https://blog.google/outreach-initiatives/education/google-scholar-labs/); [GeekWire](https://www.geekwire.com/2025/an-open-source-ai-sidekick-for-scientists-ai2s-new-asta-agent-platform-aims-to-spark-big-discoveries/); [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/); [TFN](https://techfundingnews.com/edison-raises-70m-ai-scientist-platform/)
- **Consolidation:** Litmaps acquired ResearchRabbit (May 2025), and Research Solutions acquired scite (Dec 2023). — [IT Brief NZ](https://itbrief.co.nz/story/litmaps-acquires-researchrabbit-raises-1-million-for-ai); [PitchBook](https://pitchbook.com/profiles/company/229089-79)
- **Publisher licensing into AI tools:** Wiley with Perplexity (May 2025), Springer Nature with Edison (Sep 2026). — [Wiley](https://newsroom.wiley.com/press-releases/press-release-details/2025/Wiley-and-Perplexity-Announce-New-AI-Search-Partnership/default.aspx); [Yahoo Finance](https://finance.yahoo.com/technology/ai/articles/edison-scientific-announces-agreement-springer-120000986.html)
- **Open data monetising:** OpenAlex introduced mandatory API keys and usage-based pricing (Feb 2026) plus $5k and $20k institutional tiers, while keeping a free daily allowance. — [OpenAlex blog](https://blog.openalex.org/author/jason); [CASRAI](https://casrai.org/news/openalex-api-keys-mandatory-usage-based-pricing-2026)
- **Interoperability via MCP:** Elicit, Consensus and Undermind ship MCP servers. Clarivate plans to connect Primo to LLMs. — [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/); [Katina 2026 via search](https://katinamagazine.org/content/article/resource-advisor/2026/how-is-ai-transforming-academic-search)
- **Capital concentration:** the largest 2025–26 rounds went to agentic and "AI scientist" plays: Edison $70M seed at a $250M valuation, Consensus $30M, Elicit $22M. — [Bloomberg](https://www.bloomberg.com/news/articles/2025-12-18/ai-startup-edison-raises-70-million-to-speed-up-scientific-research); [WeTheFlywheel](https://wetheflywheel.com/en/comparisons/elicit-vs-consensus-vs-undermind/); [fast.io](https://fast.io/resources/elicit-ai-review-2026/)
- **Evaluation infrastructure:** open benchmarks are emerging (AstaBench, DeepResearch Bench), along with research on citation verification. — [HPCwire](https://www.hpcwire.com/aiwire/2025/08/27/ai2-launches-asta-an-open-agentic-ecosystem-for-science/); [arXiv 2506.11763](https://arxiv.org/pdf/2506.11763)

### Inferences
- Standalone "AI search over papers" is being commoditised by free giants (Google Scholar Labs, Asta) and by general LLM deep-research agents. Paid startups are differentiating upward into regulated and enterprise evidence synthesis (Elicit) or into licensed content and autonomous science (Edison).
- Expect more acquisitions of small discovery tools by larger players (publishers, analytics firms, larger AI startups), as the Litmaps and scite deals show.
- Relevance for Strata (a work-to-evidence workspace): the patterns that recur in this segment are provenance and auditability (transparent queries, citation-level grounding, reproducible runs) and immutable evidence records. Researchers' main distrust stems from non-reproducible AI outputs.

### Gaps
- I found no reliable forecasts or market-size figures (TAM, CAGR) for this segment.
- I found no confirmed news of Elsevier, Clarivate or Digital Science acquiring AI-native discovery startups in 2025–26.
- Whether Google will make Scholar Labs generally available, or monetise it, is unknown as of Nov 2026.
