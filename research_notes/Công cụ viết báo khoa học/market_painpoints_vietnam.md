# Scientific paper-writing tools: market, adoption, pain points and gaps (Vietnam lens)

Research notes compiled 2026-11-08. Every figure carries its year. Vendor and publisher surveys and market-research reports are labeled with their bias. Scope: scientific papers and theses only, not journalism.

## 1. How researchers combine tools across the workflow, and where the time goes

### Takeaway
Researchers build their toolchains from many separate, loosely connected tools, and by 2025 most of them already use general-purpose AI. Only a minority use AI tools built for research. The best-quantified time sink is journal formatting and reformatting, at a median of about 14 hours per manuscript (2019 data). The co-author and supervisor review loop is widely described as painful, but there is little quantitative evidence on it.

### Cited Findings
**Toolchain breadth (older baseline)**
- Kramer & Bosman's "101 Innovations" survey (2015–2016) collected 20,663 responses from a largely self-selected group of researchers, librarians, editors and publishers, in seven languages. It asked about tool use across 17 research activities, using non-probability sampling. — [GMU Press summary](https://publishing.gmu.edu/press/global-survey-of-scholarly-communication-tool-usage/); [Kaggle dataset](https://www.kaggle.com/datasets/bmkramer/101-innovations-research-tools-survey/data)
- The project sorted its 101 tools into six workflow phases, one of which is writing. — [LSE Impact blog, 2015](https://blogs.lse.ac.uk/impactofsocialsciences/2015/11/11/101-innovations-in-scholarly-communication/); [Digital Scholarship Leiden](https://www.digitalscholarshipleiden.nl/articles/101-innovations-in-scholarly-communication)
- (I found no breakdown in my sources of the shares using Word, Google Docs or Overleaf. See Gaps.)

**AI adoption, 2024–2025 (publisher-run surveys, so publisher bias applies)**
- Wiley ExplanAItions 2025 (n≈2,430, fielded August 2025): 84% of researchers use AI in some part of their work, up from 57% the year before. 62% use it for research or publication tasks, up from 45%. — [Wiley key findings](https://www.wiley.com/en-us/about-us/ai/study/key-findings); [Wiley full report PDF](https://www.wiley.com/content/dam/wiley-com/en/pdfs/about/wiley-explanaitions-2025-the-evolution-of-ai-in-research.pdf); sample size from [AnswerThis summary](https://answerthis.io/blog/how-researchers-use-ai) (secondary)
- Wiley 2025: 80% had used a general-purpose tool (ChatGPT and similar), but only about 25% had tried a research-specific AI tool. 64% worried about inaccuracies and hallucinations, and 58% about privacy and security. — [AnswerThis summary of Wiley](https://answerthis.io/blog/how-researchers-use-ai) (secondary; check against the Wiley PDF)
- 73% of Wiley respondents want publishers to give clearer guidance on responsible AI use. The LSE post argues researchers need dedicated tools rather than off-the-shelf AI. — [LSE Impact, July 2026](https://blogs.lse.ac.uk/impactofsocialsciences/2026/07/03/researchers-need-dedicated-tools-not-off-the-shelf-ai/)
- Elsevier "Researcher of the Future" 2025 (>3,200 researchers, 113 countries): 58% had used AI for work, up from 37%. Among users, 61% used it to find and summarize studies, 51% for literature reviews, 41% for grant proposals and 38% to write or draft papers and reports. — [Elsevier Connect](https://www.elsevier.com/en-in/connect/how-ai-is-transforming-researchers-daily-work)
- Note: Wiley's 84% and Elsevier's 58% are not comparable, because the two surveys define "use" differently. — [AnswerThis summary](https://answerthis.io/blog/how-researchers-use-ai)

**Time sinks**
- Formatting: LeBlanc et al. (PLOS ONE, 2019), surveying 372 researchers in 41 countries, found a median of 14 hours to format each manuscript, or about 52 hours per person per year. That works out to roughly US$477 per manuscript and US$1,908 per person-year. Their aggregate estimate is about 1.5 million researcher-hours per year (2018). — [PLOS ONE](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0223116); [PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6763211/)
- Each resubmission to a different journal means adapting the manuscript to new requirements. — [Perspectives on Medical Education editorial](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7012993/)
- Peer review: a 2023 follow-up estimated about 30 hours per researcher per year spent reviewing, and repeated the 14 h / US$475 per-manuscript formatting figure. — [Research Integrity and Peer Review, 2023](https://researchintegrityjournal.biomedcentral.com/articles/10.1186/s41073-023-00128-2)
- A blog critique argues the first formatting pass will not disappear even with format-free submission, so the reformatting cycle after rejection is the part most open to reform. — [scientificallysound.org, 2022](https://scientificallysound.org/2022/04/05/preparing-a-manuscript-for-submission-or-how-to-waste-hours-of-your-life-the-problem-and-how-to-solve-it/) (opinion); see also [Science Editing on format-free submission](https://www.escienceediting.org/journal/view.php?doi=10.6087%2Fkcse.302)
- Language burden: Springer Nature's Curie launch cited research finding that non-native English-speaking scientists take 51% more time to write a paper. — [Springer Nature press release, Oct 2023](https://group.springernature.com/gp/group/media/press-releases/ai-powered-scientific-writing-assitant-launched/26176230)

**Co-author and version-control pain**
- "Good Enough Practices in Scientific Computing" recommends writing manuscripts in plain-text formats under version control (LaTeX or Markdown), but admits this requires every contributor to learn a much larger set of tools. It says Word and LibreOffice make collaboration harder than necessary. — [arXiv 1609.00037](https://arxiv.org/pdf/1609.00037)
- A lab-management paper describes emailing manuscript copies, which leaves co-authors working on several unsynchronized versions, as a problem compared with a single cloud document with version history. — [arXiv 2405.07774](https://arxiv.org/pdf/2405.07774)

### Inferences
- The dominant pattern is general-purpose AI layered on the legacy stack (Word, Overleaf or Google Docs, plus a reference manager and email). Research-specific tools reach only about a quarter of researchers (Wiley 2025). There is room for a workspace that links these tools together rather than replacing the editor.
- The hidden cost sits in the cycles between drafting, review, submission, rejection, reformatting and revision. Formatting is the only one with hard numbers, and those numbers are seven years old.
- Hallucination and trust concerns (64% in Wiley 2025) point directly to the value of tracing every claim to its evidence.

### Gaps
- I found no published breakdown of writing-tool shares (Word, Google Docs, Overleaf) from the 101 Innovations data. The raw data is on Kaggle and could be analyzed directly.
- I found no recent (2022–2026) independent study counting how many tools a researcher uses per paper. I also found no quantitative studies of time lost to co-author version control or to responding to reviewers.
- The 2023 BMC Medicine lower estimate (about 4 h and US$130 per reformatting) appeared only in a secondary snippet and is unverified.

## 2. Industry structure, consolidation, pricing and market size

### Takeaway
A few large owners hold the writing and reference layer. Digital Science is the most aggressive consolidator in writing: it owns Overleaf, Writefull and Papers/ReadCube, and acquired Jenni AI in October 2026. Publishers (Springer Nature, Elsevier, Clarivate) are adding AI to discovery and pre-submission tools. AI-native startups have raised modest rounds (tens of millions of dollars) and are now becoming acquisition targets. Market-size figures are analyst estimates that disagree widely.

### Cited Findings
**Incumbents and products**
- Digital Science, Overleaf and Writefull: in June 2025 Digital Science launched "AI Assist", an optional Overleaf add-on built on Writefull, for "20+ million" Overleaf users. — [Digital Science blog, June 2025](https://www.digital-science.com/blog/2025/06/digital-science-launches-new-cutting-edge-ai-writing-tools-for-20-million-overleaf-users/)
- Digital Science acquired Jenni AI (announced 29 October 2026, terms undisclosed). Jenni claims more than 8 million students and researchers in 189 countries. Digital Science plans to link Jenni to Dimensions (171 million publications), starting with full-text search, so that cited sources are "grounded in the published research record". Jenni will keep its own brand, team and pricing. Digital Science's portfolio also includes Overleaf, Papers AI and ReadCube. Jenni was founded in 2020. — [Digital Science press release](https://www.digital-science.com/press-releases/digital-science-acquires-jenni-ai/); [Research Information](https://www.researchinformation.info/news/digital-science-acquires-ai-research-and-writing-platform-jenni-ai/); [PR Newswire](https://www.prnewswire.com/news-releases/digital-science-acquires-jenni-ai-connecting-8-million-students-and-researchers-to-the-published-research-record-302922620.html)
- Cactus Communications, Paperpal: Paperpal passed 3 million users (announced 24 November 2025), having reached 1 million about 18 months after launch. It began inside Overleaf, then expanded to Google Docs and a Chrome extension. — [Cactus press release](https://cactusglobal.com/media-center/paperpal-crosses-3-million-users-strengthening-global-footprint-as-a-trusted-ai-academic-writing-and-research-assistant/); [Paperpal 2025 Wrapped](https://paperpal.com/blog/news-updates/paperpal-2025-wrapped)
- Springer Nature, Curie: launched 13 October 2023 as an AI writing assistant (translation into English plus English editing) aimed at non-native English speakers. It was offered through Springer's pre-submission checklist and as a Word add-in. In a company trial (July 2022, 793 Chinese authors), 91% of opt-in users rated it good or excellent, and Springer reports a 14% uplift in publishing success. These are company-reported figures. — [Springer Nature press release](https://group.springernature.com/gp/group/media/press-releases/ai-powered-scientific-writing-assitant-launched/26176230)
- Clarivate, Web of Science Research Assistant: a generative-AI chat interface over the WoS citation graph, launched 4 September 2024, with semantic search added later. — [Clarivate news](https://clarivate.com/news/clarivate-launches-generative-ai-powered-web-of-science-research-assistant/); [Clarivate blog](https://clarivate.com/academia-government/blog/advancing-research-with-ai-new-features-in-the-web-of-science-research-assistant/)
- Elsevier, Scopus AI: introduced in 2024. A comparative study notes Elsevier marketing that implies it can draft review articles and introductions with little human input. — [ResearchGate comparative study](https://www.researchgate.net/publication/397356733_Artificial_Intelligence_in_Academic_Research_A_Comparative_Study_of_Scopus_AI_and_Web_of_Science_Research_Assistant)

**Startup funding, 2023–2026**
- Elicit: US$9M seed in September 2023, then a US$22M Series A at a US$100M valuation in February 2025, led by Spark Capital and Footwork. Elicit reported more than 400k monthly researchers. — [Elicit blog](https://elicit.com/blog/series-a); [Dealroom](https://app.dealroom.co/news/feed/elicit-secures-22m-for-ai-platform); [recentfunding](https://recentfunding.com/companies/elicit/)
- Consensus: a US$29.7M Series B according to an SEC filing dated July 2026, investors not named. — [Dealroom news](https://dealroom.co/news/139722-consensus-raises-29-7m-series-b-for-its-ai-research-search-engine/)
- SciSpace (formerly Typeset): the sources conflict. Wellfound lists a Series A in December 2021 with an undisclosed amount, and PitchBook reports about US$3.85M raised in total. I found no 2025–2026 round. — [Wellfound](https://wellfound.com/company/typeset/funding); [PitchBook](https://pitchbook.com/profiles/company/493664-95)
- Jenni AI: the only outside funding on record is a US$250K pre-seed (December 2021). It exited to Digital Science in October 2026. — [Wellfound](https://wellfound.com/company/jenni-ai-2/funding); [Digital Science](https://www.digital-science.com/press-releases/digital-science-acquires-jenni-ai/)

**Market size (analyst estimates with inconsistent definitions; treat as low confidence)**
- AI writing assistant software (broad): US$1.77B (2025) to US$4.88B (2030), per Mordor Intelligence. The same report says academic and technical writing is growing at a 23.1% CAGR to 2030, with no dollar figure given. — [Mordor Intelligence](https://www.mordorintelligence.com/industry-reports/artificial-intelligence-writing-assistant-software-market)
- Other estimates: about US$6.2B (2025) per another vendor, and US$91B (2025) to US$989B (2035) per Precedence Research, which is an implausible outlier. — [GMI](https://www.gminsights.com/industry-analysis/ai-writing-assistant-software-market); [Precedence Research](https://www.precedenceresearch.com/ai-writing-assistant-software-market)
- AI writing assistants for education: US$1.2B (2024) to US$8.9B (2033). — [MarketIntelo](https://marketintelo.com/report/ai-writing-assistants-for-education-market)

### Inferences
- Consolidation is moving toward "writing grounded in a citation database": Jenni plus Dimensions, Writefull inside Overleaf, Curie in the Springer submission flow, Scopus AI and the WoS Research Assistant. These grounding efforts work at the level of the literature citation. None of them traces claims to the author's own data, analyses or figures.
- Startup rounds of US$20–30M and the Jenni exit suggest investors see AI research tools as features that big players will buy, rather than as standalone giants. A new entrant should plan around connecting to these incumbents (Overleaf, Zotero/EndNote, Dimensions) rather than competing head-on.
- Pricing: most AI writing tools sell freemium individual subscriptions, while publishers and analytics firms sell institutional licenses. I did not verify specific price points (see Gaps).

### Gaps
- I did not verify current pricing for Overleaf, Paperpal, Jenni, Elicit, SciSpace, EndNote or Mendeley in this pass.
- I found no recent primary sources on Mendeley or EndNote AI features, Wiley/Atypon Authorea status, Turnitin's market position or revenue, or Cactus revenue.
- I found no credible market size for the narrow "academic manuscript writing software" segment. Every number above is broad AI-writing or education, from market-research vendors.

## 3. Unmet needs and gaps (traceability, provenance, supervisor loops, revisions, multilingual)

### Takeaway
Existing tools solve single steps: editing English, finding papers, formatting citations, checking similarity. Nothing found links claims in a manuscript to the underlying data, analyses, figures and citations, and keeps that link across revision rounds and co-author or supervisor feedback. Evidence for the collaboration pains is mostly qualitative or anecdotal.

### Cited Findings
- Trust gap: 64% of Wiley 2025 respondents worry about AI hallucinations and inaccuracies, and 73% want clearer guidance. — [AnswerThis/Wiley](https://answerthis.io/blog/how-researchers-use-ai); [LSE Impact 2026](https://blogs.lse.ac.uk/impactofsocialsciences/2026/07/03/researchers-need-dedicated-tools-not-off-the-shelf-ai/)
- The incumbents' answer to grounding covers literature only: Digital Science says linking Jenni to Dimensions will ground cited sources in the published record. A secondary analysis notes this integration is still to come. — [Digital Science](https://www.digital-science.com/press-releases/digital-science-acquires-jenni-ai/); [superpowerdaily](https://superpowerdaily.com/posts/digital-science-buys-jenni-ai-with-research-data-integration-still-ahead) (secondary)
- Supervisor and co-author loop: a 2024 study of doctoral students and supervisors found uncertainties were made worse when co-authoring with more than one supervisor, and students reported conflicting comments from supervisor co-authors. — [Higher Education Research & Development, 2024](https://www.tandfonline.com/doi/full/10.1080/07294360.2024.2354253)
- Supervisors describe feedback overflow, where students receive and then ignore large volumes of comments, as common. Practitioner guides suggest smaller draft chunks so feedback is more focused. — [A Happy PhD](https://ahappyphd.org/posts/quickie-feedback/) (anecdotal); [Thesis Whisperer](https://thesiswhisperer.com/2012/07/20/giving-feedback-on-student-drafts/) (anecdotal, 2012)
- Version control versus usability: plain-text plus Git solves versioning but creates a tool-learning barrier for co-authors. — [Good Enough Practices, arXiv](https://arxiv.org/pdf/1609.00037)
- Correcting the record after publication: there is research on amending the published literature through version control. — [PMC9845965](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9845965/)
- Multilingual need: non-native English speakers spend 51% more time writing (cited by Springer Nature). Curie and Paperpal target this group explicitly. — [Springer Nature](https://group.springernature.com/gp/group/media/press-releases/ai-powered-scientific-writing-assitant-launched/26176230); [Cactus](https://cactusglobal.com/media-center/paperpal-crosses-3-million-users-strengthening-global-footprint-as-a-trusted-ai-academic-writing-and-research-assistant/)
- Reformatting for each new journal is a recognized sink (see section 1). — [PLOS ONE 2019](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0223116)

### Inferences (gap map for a "one profile per paper" workspace)
- **Linking claims to evidence:** no tool in the sources maps a sentence or claim to its dataset, analysis script or run, figure, or citation. Literature grounding (Jenni plus Dimensions, Scopus AI) covers citations only. This is the clearest opening.
- **Figure provenance:** no product in the sources tracks which data version or script produced each figure or table. This matters because analyses change between revision rounds.
- **Response to reviewers across rounds:** no tool found treats reviewer comments as tracked items, each with an owner, a status and links to the changed text or evidence. Researchers currently do this by hand in Word tables (practitioner knowledge, not sourced).
- **Supervisor feedback loop:** the 2024 HERD study points to conflicting comments from several supervisors. A shared review thread organized by claim or section, with a decision log, would address this directly.
- **Thesis management:** Vietnamese PhD rules tie the thesis to specific published papers (see section 4). A profile linking each paper to its thesis chapter and to compliance evidence (index list, Q-rank, first or corresponding author) fits the local need.
- **Multilingual:** Vietnamese-first drafting with English output, plus checks that claims stay consistent across language versions, is not covered by Curie or Paperpal, which edit English.
- **Privacy:** the Wiley figure of 58% concerned about privacy suggests that "no source data stored, only references and metadata" could help sell the product, consistent with Strata's BR10 principle.

### Gaps
- I found no independent peer-reviewed study that quantifies claim-to-evidence traceability failures in manuscripts. Retraction and reproducibility literature would be the place to look, and was not searched.
- I found no survey quantifying response-to-reviewer workload or the number of revision rounds per paper.
- I did not find dedicated thesis or supervisor-collaboration products. Only blogs and vendor marketing came up, for example thesify.ai's own "tech stack" post, which is promotional.

## 4. Vietnam context

### Takeaway
Rules drive Vietnamese publishing. PhD defense requires WoS/Scopus or approved domestic papers as first or corresponding author, and Thông tư 53/2026 keeps this requirement and adds a Q1-linked fast track. Professor titles are scored on papers under QĐ 37/2018 and the HĐGSNN scoring rules. International output has plateaued at roughly 18,000–20,000 Scopus papers a year since 2020. Predatory journals and paper-selling markets are documented. Turnitin is licensed by individual universities, and a gray market for accounts fills the access gap.

### Cited Findings
**PhD and master's requirements**
- Thông tư 18/2021/TT-BGDĐT (28 June 2021, replacing TT 08/2017) requires a PhD candidate to be the main author of a WoS/Scopus paper or conference report, a book chapter from a reputable international publisher, or a domestic journal paper scoring under the HĐGSNN framework. — [Thư viện Pháp luật](https://thuvienphapluat.vn/van-ban/Giao-duc/Thong-tu-18-2021-TT-BGDDT-Quy-che-tuyen-sinh-va-dao-tao-trinh-do-tien-si-480305.aspx); [Tuổi Trẻ 2021](https://tuoitre.vn/quy-che-tuyen-sinh-va-dao-tao-tien-sy-nam-2021-co-gi-moi-20210709151205396.htm); [UED analysis](https://ued.udn.vn/2021/07/15/quy-che-dao-tao-tien-si-moi-co-noi-nhung-khong-han-long/)
- In May 2026 MOET published a draft unified postgraduate regulation to replace TT 18/2021 (PhD) and TT 23/2021 (master's). The draft keeps the publication requirement, with the candidate as first or corresponding author, via WoS/Scopus, an international book chapter or a category I national journal. It adds an exemption from independent review for candidates with at least 3 WoS/Scopus papers tied to the thesis, at least 2 of them Q1. — [MOET draft](https://moet.gov.vn/tin-tuc/tin-tong-hop2/du-thao-thong-tu-ban-hanh-quy-che-tuyen-sinh-va-dao-tao-sau-dai-hoc.html); [Tuổi Trẻ/Phụ Nữ](https://tuoitre.vn/phunuonline/de-xuat-mien-phan-bien-doc-lap-cho-nghien-cuu-sinh-co-3-bai-bao-quoc-te-1101582739.htm); [VTV, May 2026](https://vtv.vn/dao-tao-tien-si-chi-con-hinh-thuc-chinh-quy-100260518003826815.htm)
- The final rule was issued as **Thông tư 53/2026/TT-BGDĐT**. Reporting says PhD training becomes full-time only, and from 2027 candidates may not work full-time elsewhere while studying. — [HCMA](https://hcma.vn/mot-so-diem-moi-ve-tuyen-sinh-va-dao-tao-trinh-do-tien-si-theo-thong-tu-so-532026ttbgddt-21696.htm); [VnExpress](https://vnexpress.net/diem-moi-cua-quy-che-tuyen-sinh-sau-dai-hoc-2026-5101642.html); [Giáo dục Việt Nam](https://giaoduc.net.vn/tu-nam-2027-ncs-khong-duoc-lam-viec-toan-thoi-gian-tai-co-quan-to-chuc-khac-trong-thoi-gian-hoc-post261401.gd)
- Critics worry the review exemption could "lower the standard". — [Vietbao](https://vietbao.vn/lo-ngai-ha-chuan-dao-tao-tien-si-592812.html)

**Professor and associate professor titles (GS/PGS)**
- The 2025 round still cites Quyết định 37/2018/QĐ-TTg (31 August 2018). Institutional councils sat 1–22 July 2025, and the State Council for Professorship (HĐGSNN) sat 20–31 October 2025. — [NEU](https://neu.edu.vn/thong-bao-ve-viec-xet-cong-nhan-dat-tieu-chuan-chuc-danh-giao-su-pho-giao-su-nam-2025/); [Thư viện Pháp luật](https://thuvienphapluat.vn/chinh-sach-phap-luat-moi/vn/ho-tro-phap-luat/chinh-sach-moi/80220/lich-xet-cong-nhan-dat-tieu-chuan-chuc-danh-giao-su-pho-giao-su-nam-2025)
- In 2025, 900 people were recognized: 71 professors (GS) and 829 associate professors (PGS). — [Cổng TTĐT Chính phủ](https://xaydungchinhsach.chinhphu.vn/danh-sach-giao-su-pho-giao-su-duoc-cong-nhan-nam-2025-119251120105745151.htm)
- Third-party summaries say professor candidates must be main author of at least 5 works and associate professor candidates at least 3, with minimum international-paper points (3 for professor, 1.5 for associate professor) and Q1/Q2 weighting. These need checking against official HĐGSNN text. — [scibase.vn](https://scibase.vn/bai-viet/tinh-khoi-luong-nghien-cuu-khoa-hoc/hoi-dong-giao-su-nha-nuoc-2025-2026-cap-nhat-diem-cong-trinh-thay-doi-can-biet-va-cach-tinh-dung) (third-party); [Nhân Dân](https://nhandan.vn/nang-cao-chat-luong-cac-cong-trinh-khoa-hoc-post889330.html)

**Publication volume**
- WoS plus Scopus publications grew from about 11,000 (2016) to about 32,400 (2020), with 21,530 Scopus papers in 2020 per MOET figures. — [VietnamNet](https://vietnamnet.vn/viet-nam-cong-bo-hon-32000-bai-bao-quoc-te-trong-1-nam-768481.html); [VnExpress](https://vnexpress.net/so-bai-bao-isi-scopus-cua-viet-nam-tang-manh-4345404.html)
- Scopus papers numbered 18,441 (2022) and 19,441 (2023), and 12,567 by July 2024 (MOET figures). The count has stayed above about 18,000 a year since 2020, so growth has slowed. — [Đại biểu Nhân dân](https://daibieunhandan.vn/nam-2024-lieu-viet-nam-co-vuot-moc-20-000-cong-bo-quoc-te-10343538.html); [Tiền Phong](https://tienphong.vn/moi-nam-viet-nam-cong-bo-trung-binh-18000-bai-bao-tren-tap-chi-khoa-hoc-quoc-te-post1565344.tpo); [Tuổi Trẻ 2023](https://tuoitre.vn/cong-bo-quoc-te-cua-viet-nam-cao-hon-cong-bo-khoa-hoc-trong-nuoc-2023090215410577.htm)
- Nearly 100,000 international papers over five years. — [Giáo dục Việt Nam](https://giaoduc.net.vn/5-nam-qua-viet-nam-cong-bo-gan-100000-bai-bao-quoc-te-post220459.gd)
- VNU Hanoi had 2,058 international publications by November 2025, up about 25% on the same period in 2024 (1,730). — [VNU Science](https://science.vnu.edu.vn/en/2025/11/19/thong-ke-cong-bo-quoc-te-scopus-wos-cua-dhqghn-thang-11-2025/)
- Nature Index 2024 Research Leaders: Vietnam ranked 44th (Share 2023 = 35.21, Count 114, +8.7%). — [Nature Index](https://www.nature.com/nature-index/research-leaders/2024/country/all/global)
- Domestic journals are entering Scopus, for example the Journal of Economics and Development (ĐH KTQD). — [KTPT](http://ktpt.edu.vn/tin-tuc/tap-chi-kinh-te-va-phat-trien-chinh-thuc-gia-nhap-danh-muc-scopus-lan-toa-khoa-hoc-viet-nam-tren-cong-dong-quoc-te.382005.aspx)

**Integrity, predatory journals and paper markets**
- Vietnamese research describes "paper-selling shops" and funded work appearing in dubious journals. HĐGSNN and NAFOSTED exclude predatory-journal papers from scoring and project acceptance. — [VJOL article](https://vjol.info.vn/upt/en/article/download/131582/108047/)
- VINIF stopped accepting MDPI and Hindawi papers from August 2020. ĐH Luật TP.HCM issued criteria for unreliable journals in November 2022, and universities warn researchers. — [Thanh Niên, Dec 2023](https://thanhnien.vn/truong-dh-canh-bao-nha-khoa-hoc-tim-cach-ne-tap-chi-san-moi-185231207234643626.htm); [VietnamNet](https://vietnamnet.vn/3-nha-xuat-ban-lon-vao-danh-sach-den-vi-nghi-ngo-chat-luong-2195258.html)
- A 2022 report describes an open market for buying and selling papers and ghostwriting for students and researchers. — [Việt Giải Trí, citing Giáo dục Việt Nam](https://vietgiaitri.com/vi-sao-ton-tai-thi-truong-soi-dong-mua-ban-bai-bao-khoa-hoc-20220225i6330373/) (low-quality aggregator)
- Debate on predatory-journal criteria for the humanities. — [Tia Sáng](https://tiasang.com.vn/van-hoa/tieu-chi-tap-chi-san-moi-khoi-nganh-nhan-van/)

**Tools and licensing**
- ĐH Nha Trang bought a Turnitin license and requires similarity reports or no-plagiarism pledges for master's and PhD theses. ĐH Sư phạm Hà Nội bought anti-plagiarism software for all staff (2017). — [NTU](https://ntu.edu.vn/tin-tuc/kiem-soat-chat-che-hanh-vi-dao-van-de-nang-cao-chat-luong-san-pham-hoc-thuat); [Tuổi Trẻ 2017](https://tuoitre.vn/truong-dai-hoc-rao-riet-chong-dao-van-20171013085442991.htm)
- Turnitin is sold only to institutions, so students outside licensing universities cannot check their own work. A commercial resale and gray market for accounts exists (doit-turnitin.com, premiumvns). — [Nhân Hòa](https://nhanhoa.com/tin-tuc/phan-mem-check-dao-van-turnitin.html); [DoIT (self-description)](https://doit-turnitin.com/); [premiumvns](https://premiumvns.com/tai-khoan-turnitin/)

### Inferences
- In Vietnam, the paper is a unit of compliance for the degree or title as much as a unit of science. A per-paper profile that records its compliance evidence (WoS/Scopus index, quartile, author role, link to thesis chapter, similarity report) would map directly onto TT 53/2026 and HĐGSNN dossiers. The Q1 fast track in TT 53/2026 raises the stakes per paper.
- Flat national output, documented paper mills and predatory journals all favor a product that makes authorship and provenance auditable: who wrote what, which data backs which claim. This supports supervisors and institutions on integrity, provided it avoids ranking or monitoring individuals (Strata BR11).
- Cost sensitivity shows in the Turnitin account gray market. Pricing would likely need institutional licensing (faculty or university) plus a free student tier.
- English-language barriers make Vietnamese-to-English drafting support valuable, but the incumbents (Curie, Paperpal) already compete on English editing. The differentiator is traceability plus Vietnamese-language collaboration with the supervisor, not more English editing.

### Gaps
- I did not obtain the full text of Thông tư 53/2026 (effective date, exact publication clauses). Verify on vanban.chinhphu.vn or moet.gov.vn.
- I found no official national Scopus or WoS totals for full-year 2024 or 2025, and no Scimago country rank. Query Scimago or Scopus directly.
- I found no survey of which writing and reference tools Vietnamese researchers use (Word versus Overleaf, EndNote versus Zotero/Mendeley, ChatGPT use), nor any national or consortium licensing of EndNote, Scopus or WoS.
- I found no Vietnamese local writing or thesis-management tools in this pass. Only Turnitin resellers and university similarity rules came up. VJOL (Vietnam Journals Online) exists as a domestic journal platform but was not researched as a tool.
- I could not verify the official HĐGSNN point thresholds; the figures above come from third-party blogs.

## 5. Thesis- and supervisor-specific tools

### Takeaway
I found no dominant product for thesis or dissertation management or the supervisor-student review loop. Practice relies on general tools (Word track changes, email, Overleaf, Google Docs) plus advice. Research describes conflicting feedback from multiple supervisors and feedback overload.

### Cited Findings
- Doctoral co-authorship with supervisors: there are motivations, reservations and challenges, including conflicting comments when several supervisors co-author and supervisors declining authorship outside their own field. — [HERD 2024](https://www.tandfonline.com/doi/full/10.1080/07294360.2024.2354253)
- Practitioner guidance (anecdotal) favors small, scoped drafts with explicit feedback requests, and notes that unguided drafts receive comments on everything. — [A Happy PhD](https://ahappyphd.org/posts/quickie-feedback/); [Degree Doctor](https://www.thedegreedoctor.com/blog/phd-supervision-dealing-with-feedback-anxiety)
- Vendor "PhD tech stack" content positions Overleaf for real-time co-editing with history (promotional). — [thesify.ai blog](https://www.thesify.ai/blog/best-tools-for-phd-students-beyond-ai)
- Plain-text plus Git and Manubot-style workflows exist for reproducible manuscripts, but they demand more tool skills. — [Good Enough Practices](https://arxiv.org/pdf/1609.00037); [Manubot issue](https://github.com/manubot/rootstock/issues/109)

### Inferences
- The supervisor loop is an underserved niche. A "review request" scoped to a section or claim, a decision log, and an explicit resolution status would cut feedback overload and conflicting comments.
- In the Vietnamese setting, a thesis bundles several papers. A thesis profile that groups paper profiles, each with compliance and evidence trails, would fit TT 53/2026.

### Gaps
- I found no independent market or adoption data for thesis-management tools.
- I found no Vietnamese-language study of supervisor-student writing practices.
