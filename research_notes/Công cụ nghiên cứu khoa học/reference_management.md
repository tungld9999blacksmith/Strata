# Reference management, PDF reading/annotation and researcher PKM tools (state as of November 2026)

Scope: tools researchers use to collect, organize, annotate and cite papers. Discovery/search AI assistants and writing/editing tools are excluded except where a reference-manager vendor bundles them (e.g., Elsevier LeapSpace, noted only because it now gates Mendeley AI). Research done 2026-11-08. Many secondary sources (CASRAI, comparison blogs) have inconsistent dates and figures; this is flagged where relevant.

## 1. Main players and their status (positioning, ownership, platform, recent changes 2024–2026, AI features)

### Takeaway
The segment has split into (a) a free, non-profit, plugin-extensible incumbent (Zotero) that has deliberately not shipped native AI, and (b) publisher/analytics-owned commercial tools (Mendeley/Elsevier, EndNote and RefWorks/Clarivate, ReadCube Papers/Digital Science) that added built-in "chat with PDF / ask my library" AI in 2025–2026 and are bundling it into higher-priced tiers or institutional AI platforms. The biggest structural changes in 2025–2026: Zotero moved to a 6–10 week release cycle (Zotero 8, 9, 10 in 2026); Mendeley AI launched (Dec 2025) and is now sold through Elsevier's LeapSpace; Clarivate rebranded RefWorks as "EndNote Fusion" (6 Oct 2026); EndNote 2025 added an AI Research Assistant (Sep 2025).

### Cited Findings

**Zotero (Corporation for Digital Scholarship, non-profit, open source)**
- Zotero is a project of the Corporation for Digital Scholarship, described as "a nonprofit organization dedicated to the development of software"; its costs are funded by storage subscriptions from individuals and organizations — [Zotero Storage](https://www.zotero.org/storage)
- 22 Jan 2026: Zotero 8 released, together with a plan for feature releases every 6–10 weeks, with bug-fix updates in between — [Zotero blog, "A Faster Release Cycle for Zotero"](https://www.zotero.org/blog/); also [Digital Humanities Now](https://digitalhumanitiesnow.org/2026/01/a-faster-release-cycle-for-zotero/)
- 10 Apr 2026: Zotero 9 — Read Aloud for PDFs/EPUBs/snapshots (synced reading position), "Recently Read" collection and Last Read column, annotations insertable directly into word-processor documents, "Added By/Modified By" columns in group libraries, browser-based login preparing two-factor auth, lower memory use — [Zotero blog](https://www.zotero.org/blog/)
- 17 Aug 2026: Zotero 10 — advanced search in the main window with nested condition groups, faster full-text search and better CJK phrase matching, multi-collection/cross-library selection, undo/redo, batch editing, Reading Mode for PDFs (with annotation), smarter Read Aloud skipping citations/tables/figures — [Zotero blog](https://www.zotero.org/blog/)
- 5 Oct 2026: Read Aloud arrives in Zotero for iOS (background listening, lock screen, Siri controls); Android Read Aloud announced as "soon" but not released per blog — [Zotero blog](https://www.zotero.org/blog/)
- Read Aloud voices: "Standard" voices generated on Zotero servers (unlimited for Storage subscribers, 2 h/month for free accounts); "Premium" voices via external TTS providers (up to 2 h/month for individual Storage subscribers; small trial quota for free/institutional accounts) — [Zotero blog](https://www.zotero.org/blog/)
- No Zotero blog post through Oct 2026 describes native AI (chat/summarization) features — [Zotero blog](https://www.zotero.org/blog/); a guide likewise says that as of October 2026 Zotero has no built-in AI chat, summarizing or writing features — [Coursiv](https://coursiv.io/blog/zotero-ai); [Papersflow](https://papersflow.ai/blog/does-zotero-have-ai-2026). Conflict: an AI-vendor blog claims Zotero 9 was "the first Zotero with AI features built directly in" — [PapersGPT](https://www.papersgpt.com/en/blogs/zotero-9-10-whats-new-ai); this is not supported by the official release notes above and is likely marketing/mischaracterization.
- AI in Zotero comes via third-party plugins, e.g., Beaver (chat with library, organize, read) — [Zotero Forums](https://forums.zotero.org/discussion/126573/beaver-zotero-ai-plugin-to-chat-with-your-library-organize-discover-research-and-read-papers); Zotero MCP connecting a library to Claude Desktop/ChatGPT — [Papersflow](https://papersflow.ai/blog/does-zotero-have-ai-2026); libraries now publish guides to AI tools for Zotero — [Rice University LibGuide](https://libguides.rice.edu/c.php?g=1001613&p=11583122), [Geneva Graduate Institute LibGuide](https://libguides.graduateinstitute.ch/zotero/ai)
- Forum thread "AI 'Elephant in the Room': What Is Zotero's Strategy?" (3 Jun–12 Aug 2026): no Zotero staff response; a moderator notes "the Zotero developers do not communicate on their roadmap"; commenters counted ~29 AI plugins in early June and almost 50 by August 2026; arguments split between native, local, privacy-first opt-in AI vs. keeping core AI-free and relying on plugins ("plugins can do virtually anything Zotero can do") — [Zotero Forums](https://forums.zotero.org/discussion/132016/ai-elephant-in-the-room-what-is-zotero-s-strategy)

**Mendeley (Elsevier / RELX)**
- Mendeley Desktop: last version 1.19.8, no further updates; Elsevier says it can still be used "until we are confident the new Mendeley Reference Manager has the main functionalities," after which downloads and sign-ins will stop (support page updated 15 Apr 2026) — [Elsevier Mendeley Support](https://service.elsevier.com/app/answers/detail/a_id/36978/p/16076/supporthub/mendeley/). Conflict on download availability: Elsevier announced in 2022 that from 1 Sep 2022 new users could no longer download Desktop — [Queen's University Library](https://guides.library.queensu.ca/citing-and-citation-managers/mendeley); UCL says Desktop is no longer available to download — [UCL guide](https://library-guides.ucl.ac.uk/mendeley-desktop/mendeley-applications). No firm sign-in shutdown date found.
- Replacement: Mendeley Reference Manager (desktop + web) plus a separate Word add-in, Mendeley Cite — [CASRAI comparison (Aug 2026)](https://casrai.org/compare/mendeley-reference-manager-vs-mendeley-desktop); [Elsevier support](https://www.elsevier.support/mendeley/answer/what-is-mendeley-reference-manager)
- 8 Dec 2025: Mendeley AI launched — Reading Assistant (Q&A over a PDF with citations to the text), Compare Experiments (side-by-side table of methods/themes/findings across up to 10 PDFs), Ask My Library (citation-backed answers across the library) — [Mendeley blog](https://blog.mendeley.com/2025/12/08/the-future-in-mendeley-ai-features-are-here/); Jan 2026 follow-up — [Mendeley blog](https://blog.mendeley.com/2026/01/12/boost-your-research-efficiency-with-mendeleys-ai-tools/)
- AI limits: PDFs only (no tables, images, scanned PDFs); GDPR statement; users told not to cite AI responses — [Elsevier support](https://www.elsevier.support/mendeley/answer/getting-started-with-mendeley-ai). A library guide reports the free tier allows 5 AI questions/month and that Compare Experiments moved from free to paid — [Edinburgh Napier LibGuide](https://libguides.napier.ac.uk/c.php?g=474161&p=5313800)
- Mendeley AI features are available only in Reference Manager, not Desktop; Reading Assistant works only on documents the user is entitled to access; the upgrade page now sells LeapSpace (individual US$320/yr, ~US$26/month on yearly billing), which includes Mendeley AI; existing "Mendeley Premium" subscribers keep their plan and get full LeapSpace access; ScienceDirect AI subscribers get Mendeley AI at no extra cost; institutional licences on quote with SSO/admin console — [Elsevier Mendeley upgrade page](https://researcher.elsevier.com/mendeley-upgrade)
- LeapSpace (Elsevier AI workspace): introduced Nov 2025, live 21 Jan 2026 with 18M+ full-text articles/books, individuals could buy from Feb 2026; June 2026 expansion to 20M+ items and agentic capabilities — [Elsevier press release](https://www.elsevier.com/about/press-releases/leapspace-goes-live-the-research-grade-ai-assisted-workspace); [IT Brief](https://itbrief.co.uk/story/elsevier-unveils-leapspace-ai-workspace-for-researchers); [Elsevier press release (June 2026, agentic)](https://www.elsevier.com/de-de/about/press-releases/elsevier-expands-leapspace-with-new-agentic-capabilities-for-tasks-across-the-complete-research-workflow)
- Late-2025 non-AI updates: underline annotations, auto-suggest for author/journal fields, auto-sync between Mendeley Cite and Reference Manager — [Mendeley blog](https://blog.mendeley.com/2025/11/13/whats-new-in-mendeley-our-most-recent-releases-6/)

**EndNote (Clarivate)**
- EndNote 2025 (successor to EndNote 21) released with AI tools — [PR Newswire](https://www.prnewswire.com/news-releases/clarivate-releases-endnote-2025-with-ai-powered-research-tools-302434401.html); [EndNote upgrade page](https://endnote.com/upgrade-to-endnote-2025/)
- 23 Sep 2025: EndNote Research Assistant — document chat over full text, translation of selected text or whole PDF, "Key Takeaway" for a paper, summaries of highlighted sections; built on the Clarivate Academic AI platform; Clarivate says it uses commercially pre-trained LLMs in a retrieval framework, does not train public LLMs and "does not share or pass any user data to LLMs for any purpose" — [EndNote blog](https://endnote.com/blog/introducing-endnote-research-assistant-ai-powered-document-chat-and-translation/)
- Research Assistant is available in EndNote 2025 desktop and web, included at no extra cost — [Clarivate support FAQ](https://support.clarivate.com/Endnote/s/article/EndNote-2025-EndNote-Research-Assistant-FAQs?language=en_US)

**RefWorks → EndNote Fusion (Clarivate, via ProQuest/Ex Libris)**
- 6 Oct 2026: RefWorks renamed EndNote Fusion; users automatically redirected, no migration; new features: bulk full-text retrieval (up to 250 references), AI document analysis (summarize/compare/translate), journal suggestion from manuscript scope; plugins continue working — [Rutgers Libraries (29 Sep 2026)](https://www.libraries.rutgers.edu/news/refworks-citation-manager-will-transition-endnote); [OSU Health Sciences Library](https://hsl.osu.edu/news/refworks-now-endnote-fusion); [Einstein library](https://library.einsteinmed.edu/blogs/system/refworks-will-become-endnote-fusion-in-october)
- 13 Jan 2026: RefWorks made its Plagiarism & AI content checker (Copyleaks-based; 40 tokens of 250 words each per user per a library guide) a permanent feature — [Ex Libris release notes](https://knowledge.exlibrisgroup.com/RefWorks/Release_Notes/RefWorks_Release_Information/030_2025_RefWorks_Release_Information); [GWU Himmelfarb](https://guides.himmelfarb.gwu.edu/newsletter/2025-sep-oct/refworks-plagiarism-ai-tools)

**ReadCube Papers (Digital Science)**
- Plans: Essentials $10/mo or $95/yr; Plus $20/mo or $185/yr (up to 10 users/group); Enterprise on quote; 40% academic discount; 30-day Plus trial; web, desktop, iOS/Android; imports from EndNote/Zotero/Mendeley; SmartCite for Word and Google Docs with 10,000+ styles — [ReadCube pricing](https://about.readcube.com/pricing/)
- AI (web app only): Essentials = Chat with PDF (5/day); Plus = extended Chat with PDF, Chat with a Library (up to 20 articles), AI-powered search over 150M+ publications via Dimensions; Enterprise = Research Assistant (cited answers), AI access indicator, copyright indicator, optional Systematic Literature Review add-on, SSO, SOC2/GDPR — [ReadCube pricing](https://about.readcube.com/pricing/)
- Third-party listings report older/different prices ($55/yr, $65/yr, $7/mo) — [Toolchase](https://toolchase.com/tool/readcube/); [Ponder](https://ponder.ing/blog/readcube-papers-alternatives) — treat as outdated vs. the official page.

**Paperpile (independent, Google-Docs-centric)**
- Plans billed annually only: Regular $4.15/mo, Expert $5.75/mo (adds full-text PDF search, notes, annotations, shared folders), Enterprise custom (SAML SSO, HIPAA); 50% academic discount; group discounts up to 20%; no free tier, 30-day trial; unlimited PDF storage; Google Docs and Word plugins, Overleaf integration, iOS and Android apps. Pricing page lists no AI features — [Paperpile pricing](https://paperpile.com/pricing/). Comparison sites also describe Paperpile as handling citation management without AI — [Paperguide](https://paperguide.ai/blog/best-reference-management-software-top-tools-for-researchers/)

**Citavi (Lumivero, formerly QSR International / Swiss Academic Software)**
- Citavi Free discontinued after QSR's 2021 acquisition of Swiss Academic Software; Citavi Web needs a separate licence from Citavi desktop, though many universities include Web in site licences — [CASRAI](https://casrai.org/dictionary/term/citavi); [Lumivero community docs](https://community.lumivero.com/s/article/using-citavi-web?language=en_US)
- Lumivero markets Citavi as "academic reference management software with AI", with an assistant that summarizes articles and highlights key insights; Citavi 7 Windows in beta — [Lumivero](https://lumivero.com/products/citavi/); [Citavi 7 beta notes](https://community.lumivero.com/s/article/Citavi-7-Beta-release-notes?language=en_US)
- Prices conflict: Lumivero shop "from $90–$500"; G2 $249–$449; Capterra $519/user/yr; CASRAI says AI assistant is $29/month (unverified) — [Lumivero shop](https://lumivero.com/shop/?Family=citavi); [G2](https://www.g2.com/products/citavi/pricing); [Capterra](https://www.capterra.com/p/231999/Citavi/)

**JabRef (open source, BibTeX/BibLaTeX-native)**
- AI chat with papers introduced Aug 2024 (opt-in) — [JabRef blog](https://blog.jabref.org/2024/08/21/AI-chatting/); "since version 6, JabRef has AI functionality built in" — [JabRef docs](https://docs.jabref.org/ai)
- JabRef 6.0 alphas from Dec 2024 through 2025; v6.0-beta.1 (Sep 2026) adds jumping from AI chat citations to PDF page locations; alpha.6 dropped GPT4All as provider (unmaintained) — [GitHub releases](https://github.com/JabRef/jabref/releases); [JabRef 6.0-alpha](https://blog.jabref.org/2024/12/23/JabRef6-0-alpha/); [beta.1](https://github.com/JabRef/jabref/releases/tag/v6.0-beta.1)

**Reading/annotation tools**
- Hypothesis (non-profit social annotation, now largely LMS/education-focused): image annotation on PDFs (June 2025), @mentions (Apr 2025), video annotation in Canvas (late 2025), "Paced Social Annotation" assignment mode (Aug 2026) — [UCLA DTS](https://dts.ucla.edu/news/hypothesis-scheduled-enhancement-image-annotations); [UChicago Academic Tech](https://academictech.uchicago.edu/2025/12/10/explore-new-hypothesis-features-for-image-annotation-grading-and-more/); [Hypothesis LMS change log](https://web.hypothes.is/help/hypothesis-lms-app-change-log/)
- Readwise Reader: Full plan ~$9.99/mo billed yearly ($119.88/yr) or $12.99 monthly; Lite ($5.59/mo) excludes Reader; 30-day trial; PDF annotation judged weaker than dedicated tools; exports to Notion/Obsidian — [Readless](https://www.readless.app/blog/readwise-reader-pricing-2026); [Asian Efficiency review](https://www.asianefficiency.com/productivity/readwise-reader-review/); [Speed Reading Lounge](https://www.speedreadinglounge.com/readwise-reader-review)
- Semantic Reader (Ai2 / Semantic Scholar): augmented reader for papers (skimming highlights, inline citation cards), coverage mainly arXiv papers; Ai2 says it is incrementally rolling out features — [Semantic Scholar product page](https://webflow.semanticscholar.org/product/semantic-reader); [arXiv 2303.14334](https://www.arxiv.org/pdf/2303.14334); no evidence of discontinuation found.

**PKM tools with research plugins**
- Obsidian: Zotero Integration plugin imports citations, bibliographies and PDF annotations into literature-note templates (requires Better BibTeX for Zotero); Citations plugin (~220k downloads) reads BibTeX/BibLaTeX and CSL-JSON; others: ZotLit, Simple Citations, ScholarWeft, Deep Sit — [obsidian-zotero-integration GitHub](https://github.com/marjomol/obsidian-zotero-integration); [Obsidian Citation plugin](https://www.obsidianstats.com/plugins/obsidian-citation-plugin); [ZotLit](https://www.obsidianstats.com/plugins/zotlit); [Obsidianstats Zotero plugins roundup (May 2025)](https://www.obsidianstats.com/posts/2025-05-30-zotero-plugins); [Phelan workflow](https://medium.com/@alexandraphelan/an-updated-academic-workflow-zotero-obsidian-cffef080addd)

### Inferences
- Zotero's 2026 roadmap prioritizes reading (Read Aloud, Reading Mode), search, and group-library collaboration over AI, positioning it as the neutral "library of record" onto which AI plugins/MCP connectors attach. The plugin explosion (~50 AI plugins by Aug 2026) shows strong demand that Zotero's core is not satisfying.
- Commercial vendors use AI to justify paid tiers and to bundle reference management into broader publisher/analytics platforms (Mendeley→LeapSpace; RefWorks→EndNote Fusion under Clarivate Academic AI; ReadCube→Dimensions). Reference management itself is becoming a feature of larger "research workspace" products.
- Clarivate now controls both major institutional licences (EndNote and RefWorks), consolidating the institutional segment.

### Gaps
- Sciwheel (formerly F1000Workspace; owned by SciBite/Elsevier per background knowledge) — no 2024–2026 status or pricing found; status unknown.
- Kudos (research visibility/plain-language summary platform) — not researched; it is a dissemination tool rather than a reference manager.
- Notion and Logseq research integrations — no sources gathered (searches returned only Obsidian).
- Zotero 7 (released 2024 per background knowledge) details not verified this session; the Zotero blog page fetched showed only 2026 posts.
- No official 2025–2026 user counts for Zotero, Mendeley, EndNote, Paperpile or ReadCube were found.

## 2. Pricing and licensing (free/open source, personal subscription, institutional site licence)

### Takeaway
Three models coexist: free/open-source software with paid sync storage (Zotero, JabRef), one-time perpetual desktop licences (EndNote $275) and subscriptions (Paperpile, ReadCube, Mendeley/LeapSpace, Readwise), with institutional site licences dominant for EndNote, EndNote Fusion (RefWorks), Citavi and enterprise tiers. AI is increasingly the line between free and paid tiers.

### Cited Findings
- Zotero: software free; storage 300 MB free, 2 GB $20/yr, 6 GB $60/yr, unlimited $120/yr; group libraries draw on the owner's storage; institutional/lab storage plans exist — [Zotero Storage](https://www.zotero.org/storage)
- EndNote 2025: $275 one-time full licence; $125 upgrade from EndNote 21 or earlier; AI Research Assistant at no extra cost — [EndNote buy page](https://endnote.com/buy/); [Clarivate FAQ](https://support.clarivate.com/Endnote/s/article/EndNote-2025-EndNote-Research-Assistant-FAQs?language=en_US); student edition $149.95 at university bookstores — [UNCW bookstore](https://uncw.bncollege.com/Clarivate/Clarivate-Analytics-EndNote-2025-Student-Edition-with-AI-Download/p/718377430); institutional pricing not published — [CASRAI](https://casrai.org/guides/endnote-pricing)
- Mendeley: Reference Manager free; AI via LeapSpace at US$320/yr for individuals or institutional quote; free LeapSpace trial excludes Mendeley AI — [Elsevier upgrade page](https://researcher.elsevier.com/mendeley-upgrade)
- ReadCube Papers: $95/yr Essentials, $185/yr Plus, 40% academic discount, Enterprise on quote — [ReadCube pricing](https://about.readcube.com/pricing/)
- Paperpile: $4.15/mo Regular, $5.75/mo Expert, annual billing only, 50% academic discount, no free tier — [Paperpile pricing](https://paperpile.com/pricing/)
- Citavi: perpetual/subscription licences via Lumivero, prices vary by source ($90–$519); no free version since 2021; site licences common — [Lumivero shop](https://lumivero.com/shop/?Family=citavi); [CASRAI](https://casrai.org/dictionary/term/citavi)
- RefWorks/EndNote Fusion: institution-licensed; transition requires no new accounts — [Rutgers](https://www.libraries.rutgers.edu/news/refworks-citation-manager-will-transition-endnote)
- Readwise Reader: ~$119.88/yr (Full plan) — [Readless](https://www.readless.app/blog/readwise-reader-pricing-2026)
- JabRef: free and open source — [Wikipedia](https://en.wikipedia.org/wiki/JabRef)

### Inferences
- The price spread for AI is wide: AI is "included" in EndNote's one-time licence and ReadCube's $95 tier (with daily caps), but Elsevier gates full Mendeley AI behind a US$320/yr workspace — a likely switching trigger for cost-sensitive Mendeley users.
- Zotero's revenue depends on storage; Zotero 9's Read Aloud quotas tied to Storage subscriptions suggest Zotero is adding subscriber value without AI.

### Gaps
- Official Mendeley storage tiers in 2026 (older posts cite 2 GB free) not confirmed.
- Sciwheel, Citavi official current prices not confirmed.

## 3. Survey data on market share/usage among researchers

### Takeaway
No large, recent (2024–2026) global survey of reference-manager market share was found. Available data are small or old and conflict, but the more recent small samples show Zotero leading, followed by Mendeley, with EndNote strong in institutionally-licensed and biomedical settings.

### Cited Findings
- Faculty survey (114 respondents, date unclear, likely ~2023): 63% used reference management software; Zotero 41%, Mendeley 31%, EndNote 12% — [ResearchGate study](https://www.researchgate.net/publication/378402212_Zotero_and_Mendeley_Reference_Management_Software_for_Citation) (via search summary; not directly fetched)
- Oregon State University library poll (self-selected, undated): Zotero 33.3%, Mendeley 24.4%, EndNote 13.8% — [OSU LibGuide](https://guides.library.oregonstate.edu/c.php?g=285832&p=1906216)
- Melles & Unsworth (2015), postgraduates and researchers: EndNote 67.5% (n=52), Zotero 1.3%, Mendeley 1.3% — [EBLIP evidence summary](https://distantreader.org/stacks/journals/eblip/eblip-27794.htm)
- Informal blog reader poll (c. 2011): Mendeley 30%, EndNote 23%, Zotero 15%; "others" mostly Papers or Qiqqa — [Rogue Scholar](https://rogue-scholar.org/records/qrt17-mp532)
- Oxford legal scholars (2013): EndNote 40%, Zotero 17% — (search summary citing [Wikipedia: Reference management software](https://en.wikipedia.org/wiki/Reference_management_software))
- Survey of Mendeley/Zotero users' demographics and ideologies (open access, peer review attitudes) — [PMC6040870](https://pmc.ncbi.nlm.nih.gov/articles/PMC6040870/)

### Inferences
- Share is highly context-dependent: EndNote dominates where institutions license it (medicine, older cohorts), while Zotero/Mendeley lead among self-selecting users and early-career researchers. Single-institution figures should not be generalized.
- The 101 Innovations survey (Bosman & Kramer, 2015–16) would be the main cross-disciplinary global dataset, but its figures could not be retrieved.

### Gaps
- "101 Innovations in Scholarly Communication" reference-manager percentages not found via search.
- No Elsevier/Clarivate researcher survey with reference-manager share was found; no vendor user counts (e.g., Mendeley's historical "millions of users" or Zotero's install base) were verified this session.

## 4. Integration with word processors (Word, Google Docs, Overleaf/LaTeX/BibTeX) and citation style support (CSL)

### Takeaway
Word integration is universal; Google Docs support is a differentiator (Paperpile, ReadCube, Zotero); LaTeX/Overleaf users gravitate to Zotero+Better BibTeX, JabRef and Paperpile. CSL-based style libraries (10,000+ styles) are the norm outside EndNote's proprietary style format.

### Cited Findings
- ReadCube SmartCite for Word and Google Docs, 10,000+ citation styles — [ReadCube pricing](https://about.readcube.com/pricing/)
- Paperpile: Google Docs plugin (all plans), Word plugin, Overleaf integration — [Paperpile pricing](https://paperpile.com/pricing/)
- Mendeley: separate Word add-in Mendeley Cite (Reference Manager is no longer all-in-one) — [CASRAI](https://casrai.org/compare/mendeley-reference-manager-vs-mendeley-desktop); Mendeley Cite auto-syncs new references with Reference Manager (late 2025) — [Mendeley blog](https://blog.mendeley.com/2025/11/13/whats-new-in-mendeley-our-most-recent-releases-6/)
- Zotero 9 lets users insert annotations directly into word-processor documents — [Zotero blog](https://www.zotero.org/blog/)
- EndNote Fusion/RefWorks writing plugins continue working after rebrand — [Rutgers](https://www.libraries.rutgers.edu/news/refworks-citation-manager-will-transition-endnote)
- Obsidian Citations plugin reads BibTeX/BibLaTeX and CSL-JSON; Zotero Integration needs Better BibTeX for citekeys — [Obsidianstats](https://www.obsidianstats.com/plugins/obsidian-citation-plugin); [Phelan](https://medium.com/@alexandraphelan/an-updated-academic-workflow-zotero-obsidian-cffef080addd)
- JabRef is a BibTeX/BibLaTeX-native manager — [Wikipedia](https://en.wikipedia.org/wiki/JabRef)

### Inferences
- Interoperability via BibTeX/RIS/CSL-JSON keeps switching costs moderate for references but high for annotations and PDFs (annotations are tool-specific), which partly explains lock-in.

### Gaps
- Zotero's Word/LibreOffice/Google Docs plugins and CSL usage (background knowledge: Zotero originated CSL support and uses the CSL repository of 10,000+ styles) not verified with a fetched source this session.
- EndNote's Google Docs support and style counts not verified.

## 5. Users' pain points, switching drivers, and how AI is changing the segment

### Takeaway
Switching is driven by ownership/longevity concerns (Mendeley Desktop sunset, Elsevier ownership), cost and storage limits, capture/metadata quality, and now AI availability and privacy. AI is commoditizing "chat with PDF" and pushing incumbents toward platform bundles, while Zotero's community debates native vs. plugin AI.

### Cited Findings
- Users cite Zotero's open-source, community-committed-to-free model vs. Mendeley as an Elsevier for-profit product as a reason to choose Zotero — [DEV Community post](https://dev.to/ikx/zotero-hacks-reliably-setup-unlimited-storage-for-your-personal-academic-library-4j34)
- G2 user complaint: Elsevier pushing Reference Manager, which has fewer features than the old Desktop — [G2 Mendeley discussions](https://g2.com/products/mendeley/discuss); Mendeley support confirms the process of stopping Desktop sign-ins — [Elsevier support](https://service.elsevier.com/app/answers/detail/a_id/36978/p/16076/supporthub/mendeley/)
- Libraries publish Mendeley→Zotero migration guides — [Sarah Lawrence Libraries](https://sarahlawrence.libguides.com/Mendeley/Changes)
- Zotero's one-click capture works with more databases/catalogs/sites than Mendeley's extension; Mendeley considered better for PDF-heavy work because of its integrated viewer (older guide) — [Northwestern LibGuide](https://libguides.northwestern.edu/howtochoose)
- Storage: Zotero 300 MB free vs Mendeley 2 GB free (2024-era comparison) — [DEV Community](https://dev.to/ikx/zotero-hacks-reliably-setup-unlimited-storage-for-your-personal-academic-library-4j34)
- Zotero AI debate (2026): users want AI that is native, local, privacy-first and opt-in to avoid auditing many plugins; others want AI-free core; concerns about AI plugins writing directly to the Zotero SQLite database; calls for an official plugin store with ratings — [Zotero Forums](https://forums.zotero.org/discussion/132016/ai-elephant-in-the-room-what-is-zotero-s-strategy)
- Privacy: ReadCube AI chat processes PDFs on its servers (cloud AI) — [Ponder](https://ponder.ing/blog/readcube-papers-alternatives); Clarivate stresses no user data passed to LLMs for training — [EndNote blog](https://endnote.com/blog/introducing-endnote-research-assistant-ai-powered-document-chat-and-translation/); Mendeley advises excluding sensitive information from queries and not citing AI output — [Elsevier support](https://www.elsevier.support/mendeley/answer/getting-started-with-mendeley-ai)
- AI-native competitors position as "AI companion" alternatives to Zotero — [Atlas Workspace](https://www.atlasworkspace.ai/blog/zotero-alternatives); paperguide markets "AI reference managers" — [Paperguide](https://paperguide.ai/blog/ai-reference-manager-tools/)
- Entitlement constraint: Mendeley Reading Assistant only works on documents the user is entitled to access — [Elsevier upgrade page](https://researcher.elsevier.com/mendeley-upgrade)

### Inferences
- AI features converge on three patterns: single-document Q&A/summarization, multi-paper comparison tables, and library-wide Q&A with citations. They differ mainly in quotas, pricing gates and data-handling promises, so trust/provenance (citations back to source passages) is becoming the key differentiator.
- Recurring pain points for a product like Strata to note: fragmented plugin ecosystems, annotation lock-in, uncertain product longevity under publisher ownership, and researchers' need to verify AI output against the source.
- Mendeley users facing the LeapSpace paywall for full AI and Desktop sunset are a likely source of churn to Zotero (+AI plugins) or ReadCube.

### Gaps
- Direct Reddit (r/AskAcademia, r/PhD) sentiment threads from 2025–2026 were not surfaced by search; sentiment above comes from forums, G2 and library guides.
- No quantitative data on AI adoption within reference managers (e.g., share of users using chat-with-PDF).
