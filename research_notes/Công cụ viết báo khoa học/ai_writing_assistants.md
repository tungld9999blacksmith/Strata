# AI writing and literature assistants for scientific papers, and the policies on their use (status as of Nov 2026)

Research notes compiled 2026-11-08. About 20 searches and fetches. Most pricing data comes from third-party aggregators, and several policy summaries come from secondary sources (CASRAI, university pages). Each item is flagged where that applies. Data older than 2026 carries its year.

## Q1. Academic language and editing AI (Writefull, Paperpal, Trinka, Grammarly, Curie, DeepL Write): features, pricing, ownership

### Takeaway
A mature, low-cost tier of "academic English" editors exists, priced at about USD 80–150 per year with free tiers. They are sold through manuscript platforms such as Overleaf and Word. Prices reported by aggregators conflict, so vendor pages must be checked before quoting a figure.

### Cited Findings
- Paperpal Prime: about USD 25/month or USD 144/year per a help-center reading dated 2026-10-29. The free plan allows about 200 edits/month. Another listing gives USD 25/month, USD 55/quarter, USD 139/year, and team pricing from USD 107 for 2–5 members. — [manusights Paperpal vs Trinka](https://manusights.com/blog/paperpal-vs-trinka); [researcher.life Paperpal review](https://researcher.life/blog/article/paperpal-review-key-features-pricing-plans-and-how-to-use/) (researcher.life is Cactus-owned, so this is a vendor source)
- Paperpal runs in Word, Google Docs, Chrome, the web and Overleaf. — [manusights Paperpal vs Trinka](https://manusights.com/blog/paperpal-vs-trinka)
- Trinka pricing conflicts across sources: about USD 80/year in one comparison and a Premium plan of about USD 144/year in another. A free Basic plan plus Premium and Premium Plus individual plans exist. — [manusights: is Trinka worth it](https://manusights.com/blog/is-trinka-worth-it); [tesify.es comparison 2026](https://tesify.es/trinka-vs-paperpal-vs-writefull-ingles-academico-2026)
- Writefull Premium costs about USD 21/month or USD 150/year, citing Writefull's June 2026 pricing page. A free tier gives basic language feedback in Word and Overleaf. — [aitoolsatlas Writefull pricing](https://aitoolsatlas.ai/tools/writefull/pricing); [toolradar 2026 academic writing tools](https://toolradar-site.pages.dev/best-ai-tools-academic-writing-2026)
- Writefull is integrated in Overleaf. — [tesify.it Paperpal vs Writefull vs Trinka 2026](https://tesify.it/blog/paperpal-vs-writefull-vs-trinka-2026-editor-ia-inglese-accademico)

### Inferences
- Ownership, from background knowledge and not verified this session: Writefull belongs to Digital Science, the same group as Overleaf. Paperpal belongs to Cactus Communications. Trinka belongs to Crimson Interactive (Enago). Curie belongs to AJE, part of Springer Nature's research solutions. DeepL Write belongs to DeepL. Publisher and editing-service ownership matters: these vendors also sell editing services and have an interest in survey framing.
- Because all three academic editors cost about USD 140–150/year, they compete on integration (Overleaf, Word) and discipline-specific checks rather than on price.

### Gaps
- No primary pricing or feature pages were fetched for Grammarly, Curie (AJE) or DeepL Write. Their current prices and academic-specific features are unverified.
- Vendor claims about "submission readiness" checks (journal-fit and reference checks in Paperpal and Trinka) were not verified.

## Q2. AI drafting and literature-review tools (Jenni, SciSpace, Elicit, Consensus, Scite, Undermind, Deep Research, Claude, Gemini, NotebookLM, "AI scientist" products)

### Takeaway
Literature-search assistants (Elicit, Undermind, Scite, SciSpace, Consensus) cost about USD 10–50 per month. Fully autonomous "AI scientist" systems got papers past peer review in 2025 (an ICLR workshop and, per the vendor's own claim, the ACL main track). Fabricated or wrong citations remain the main failure mode, documented in published literature (see Q6).

### Cited Findings
- Elicit: free tier; paid plans reported at Plus about USD 10–12/month and Pro about USD 49/month billed annually. Sources conflict. — [costbench Elicit vs Scite](https://www.costbench.com/compare/elicit-vs-scite/); [theaiagentindex Undermind vs Elicit](https://theaiagentindex.com/compare/undermind-vs-elicit)
- Undermind: free tier; Pro about USD 16/month billed annually or USD 20 monthly. Another source says USD 15. — [theaiagentindex Undermind vs Elicit](https://theaiagentindex.com/compare/undermind-vs-elicit); [neuronfeed Elicit vs Undermind](https://neuronfeed.com/compare/elicit-vs-undermind)
- Scite pricing conflicts: USD 0–20, USD 12–40 per user per month, or "no public price". SciSpace is listed from about USD 12/month on one site and with no public price on another. No reliable Consensus pricing was found. — [toolradar Elicit vs Scite](https://toolradar.com/compare/elicit-vs-scite); [nextool Elicit vs SciSpace](https://nextool.ai/compare/elicit-ai-vs-scispace-ai)
- One 2026 roundup (a single review site) ranked Elicit first for finding relevant papers and Scite highest for citation accuracy. — [toolradar 2026 research paper tools](https://toolradar-site.pages.dev/best-ai-tools-research-papers-2026)
- A 2025 JMIR Mental Health study found about 1 in 5 GPT-4o-generated references for literature reviews were fully fabricated, and nearly two-thirds were fake or contained errors. — reported via [Enago Responsible AI](https://www.enago.com/responsible-ai-movement/resources/ai-generated-fake-references-scholarly-integrity) (secondary; primary JMIR paper not opened)
- Sakana "AI Scientist-v2" (Mar 2025): 3 fully AI-generated papers were submitted to an ICLR 2025 workshop and 1 was accepted. Sakana withdrew it before publication. Workshops are more permissive than main tracks. — [Sakana AI blog](https://sakana.ai/ai-scientist-first-publication/); [TechCrunch 2025-03-12](https://techcrunch.com/2025/03/12/sakana-claims-its-ai-paper-passed-peer-review-but-its-a-bit-more-nuanced-than-that)
- Intology "Zochi": its paper was reportedly accepted to the ACL 2025 main proceedings with a meta-review score of 4/5 (top 8.2%). This is the company's claim, relayed by CASRAI and not verified against ACL records. — [CASRAI](https://www.casrai.org/news/fully-ai-generated-papers-passing-peer-review-zochi-sakana)
- In both cases, human researchers remained the named, accountable authors. — [CASRAI](https://www.casrai.org/news/fully-ai-generated-papers-passing-peer-review-zochi-sakana)
- arXiv CS (31 Oct 2025) stopped accepting review, survey and position papers that have not been peer-reviewed, citing a flood of LLM-assisted surveys. A Jan 2026 preprint estimates LLM-generated content in review papers rose from 12.9% (2023) to 28.2% (2025). — [Decrypt](https://decrypt.co/347196/arxiv-blocks-ai-generated-survey-papers-flood-trashy-submissions); [arXiv 2601.17036](https://arxiv.org/html/2601.17036)
- A Cornell-led study (reported Dec 2025) found that many AI-assisted papers look polished on the surface but are less likely to pass peer review. — [Euronews 2025-12-31](https://www.euronews.com/2025/12/31/scientists-are-publishing-more-than-ever-with-ai-but-not-all-papers-measure-up-study-finds)

### Inferences
- Common weaknesses across tools are fabricated or wrong citations and shallow, survey-style synthesis. The arXiv CS policy is the clearest institutional signal that low-quality LLM surveys are a real burden.
- A tool that verifies each claim against a real DOI or retrieved full text addresses the main documented failure.

### Gaps
- Primary product pages for Jenni AI, SciSpace, Consensus, OpenAI Deep Research, Claude, Gemini and NotebookLM were not fetched. No verified 2026 features or prices for them are given here.
- Agents4Science 2025 (a conference with AI-authored papers) and FutureHouse/Edison "Kosmos" did not appear in search results and are not verified.
- Google "AI co-scientist" is not covered.

## Q3. Usage data: how many researchers use generative AI for writing (by career stage and region)

### Takeaway
Self-reported AI use by researchers rose sharply during 2024–2025: Elsevier puts it at 58% in 2025 (37% in 2024), and Wiley reports 84% (Aug 2025). Drafting papers is a minority but large use, at 38% in Elsevier's data. Text-based studies show the fastest growth among non-English-speaking and less-established scientists. Most of these surveys are funded by publishers.

### Cited Findings
- Wiley ExplanAItions, wave 1 (publisher-funded; published Feb 2025): almost 5,000 researchers. More than 60% cited a lack of guidelines and training as barriers, and 70% wanted publishers to set clear rules on acceptable AI use. Manuscript preparation and writing assistance was flagged as a near-term use. — [Wiley press release, Feb 2025](https://newsroom.wiley.com/press-releases/press-release-details/2025/Wiley-Identifies-Emerging-AI-Research-Applications-in-New-Study-Announces-Forthcoming-Guidelines-for-Authors/default.aspx); [NISO summary](https://www.niso.org/niso-io/2025/02/wiley-explanaitions-ai-study)
- Wiley ExplanAItions, wave 2 (publisher-funded): 2,430 researchers surveyed in Aug 2025. AI adoption reached 84%, and expectations underwent a "reality check". — [BusinessWire, Oct 2025](https://businesswire.com/news/home/20251007928124/en/AI-Adoption-Jumps-to-84-Among-Researchers-as-Expectations-Undergo-Significant-Reality-Check) (full release returned 403; figures from the headline and search summary)
- Elsevier "Researcher of the Future" 2025 (publisher-funded): more than 3,200 researchers in 113 countries. 58% use AI for work, up from 37% in 2024. Uses: finding and summarizing research 61%, literature reviews 51%, grant drafting 41%, data analysis 38%, drafting papers 38%. Only 27% report adequate training, and only 22% think AI tools are currently trustworthy. — [Elsevier insights](https://www.elsevier.com/insights/confidence-in-research/researcher-of-the-future); [Elsevier Connect](https://www.elsevier.com/en-in/connect/how-ai-is-transforming-researchers-daily-work)
- Nature survey, 2025 (Kwon, *Nature* 641, 574–578): "Is it OK for AI to write science papers? Nature survey shows researchers are split." Detailed numbers were not retrieved. An earlier 2023 Nature survey of about 1,600 researchers found nearly 30% had used LLMs to help write. — cited in [arXiv 2512.06705](https://arxiv.org/pdf/2512.06705)
- Text-based estimate: LLM-modified content grew steadily over 2020–Sep 2024 across 1,121,912 papers (arXiv, bioRxiv, Nature portfolio). It reached up to 22% in computer science and up to 9% in mathematics and the Nature portfolio. Rates were higher among frequent preprinters, in crowded fields and in shorter papers. — [Liang et al. 2025, Nature Human Behaviour](https://nlp.stanford.edu/~manning/papers/Liang_et_al-2025-Nature_Human_Behaviour.pdf); 2024 preprint version: [arXiv 2404.01268](https://arxiv.org/html/2404.01268v1)
- In papers from non-English-speaking countries, AI-generated sentences rose about 400% (from 0.04 to 0.20 of sentences). Journal AI policies did not curb the rise. — [arXiv 2512.06705, "Academic journals' AI policies fail to curb the surge in AI-assisted academic writing"](https://arxiv.org/pdf/2512.06705)
- One study concludes that AI-assisted writing is growing fastest among non-English-speaking and less-established scientists, and that AI is helping non-native speakers gain a publishing edge. — [Moonlight review](https://www.themoonlight.io/review/ai-assisted-writing-is-growing-fastest-among-non-english-speaking-and-less-established-scientists); [Science|Business](https://sciencebusiness.net/node/60623/preview/0pe46pyfN237a7asuZwJfGieMqsiTHeBtNc7N0Kfjmc)
- Corporate researchers (Elsevier): 33% do not yet use AI at work. — [SelectScience](https://www.selectscience.net/article/new-elsevier-survey-finds-one-in-three-corporate-researchers-have-not-yet-used-ai-at-work)

### Inferences
- Survey headlines are not comparable. Wiley's 84% counts any AI use, while Elsevier's 58% counts work use. Publishers that sell AI products and need AI policies fund these surveys, which may bias their framing toward adoption.
- Bibliometric (text-based) evidence and survey evidence agree on the direction: rising use, concentrated among non-native English authors and in CS.

### Gaps
- No Vietnam-specific or Southeast Asia-specific usage figures were found.
- The Oxford University Press 2024 researcher survey was not retrieved. Breakdowns by career stage from Wiley and Elsevier were not retrieved because the primary reports were not opened.

## Q4. Policies: ICMJE, COPE, publishers, arXiv, funders (NIH, ERC), Vietnam

### Takeaway
A consensus has held since 2023: AI cannot be an author, authors must disclose use and remain accountable, generative images are mostly banned, and reviewers must not upload manuscripts to AI. In 2025–2026, funders added stricter rules: NIH does not treat applications substantially developed by AI as original and caps PIs at 6 applications per year, and ERC banned AI in proposal evaluation (Mar 2026). No binding Vietnamese guidance specific to research publishing was found.

### Cited Findings
- Springer Nature: reviewers must not upload manuscripts to generative AI tools because of confidentiality. Generative AI images are not permitted except in narrow cases (legally sourced, directly about AI, or based on verifiable scientific data) and must be labeled. Non-generative ML image enhancement must be disclosed in the caption. — [Springer editorial policy: AI](https://www.springer.com/us/editorial-policies/artificial-intelligence--ai-/25428500); [Springer Nature AI guidance](https://group.springernature.com/br/group/ai/ai-guidance-for-our-researchers-and-communities); [npj QI AI policy](https://www.nature.com/npjqi/editorial-policies/ai)
- Elsevier: authors may use generative AI in preparation with oversight and disclosure. Creating or altering images and graphical abstracts with generative AI is not allowed. Reviewers must not upload a manuscript, any part of it, or even their own review report (including just to polish language) to a generative AI tool. Review and editorial decisions remain human responsibilities. — [Elsevier generative AI policies for journals](https://www.elsevier.com/about/policies-and-standards/generative-ai-policies-for-journals)
- ACM: generative AI may not be listed as an author. Use to create content is permitted but must be fully disclosed. AAAI, ACL, ACM and IEEE all have disclosure guidelines, as do 35 of 65 top CS conferences. — [arXiv 2608.23271, AI disclosure in CS research](https://arxiv.org/pdf/2608.23271)
- IEEE: AI co-authorship is barred, and using AI to fabricate or manipulate data, figures or code is treated as a research-integrity violation. — [CASRAI guide on IEEE](https://casrai.org/guides/ieee-generative-ai-authorship-policy-vs-3-part-test) (secondary)
- COPE position statement "Authorship and AI tools" (Feb 2023): AI tools cannot meet authorship criteria. A reaffirmation in 2025 was reported but not verified. — [CASRAI](https://casrai.org/wp/?p=2528) (secondary)
- Wiley: AI is permitted as a tool with disclosure, and Wiley released comprehensive guidelines for authors, editors and reviewers in 2025. — [Nordmedia summary](https://nordmedianetwork.org/latest/news/wiley-releases-comprehensive-ai-guidelines-after-global-survey-findings/); [CASRAI](https://casrai.org/wp/?p=2528)
- arXiv CS (Oct 31, 2025): review, survey and position papers are accepted only after peer review. Other sections may follow. Critics argue the rule disadvantages junior and low-resource authors. — [Decrypt](https://decrypt.co/347196/arxiv-blocks-ai-generated-survey-papers-flood-trashy-submissions)
- NIH NOT-OD-25-132 (effective for applications on or after Sep 25, 2025): applications substantially developed by AI "will not be considered original" and may be non-compliant. Each PI is limited to 6 applications per year, after one PI submitted more than 40 in a round. NIH says it may use AI detection and revoke awards after funding. Sources disagree on whether the cap counts per calendar year or per council round. — [Case Western summary](https://case.edu/research/about/ortm-updates/nih-limits-pis-six-applications-year-issues-guidance-ai-use-research-applications); [Ohio State](https://research.osu.edu/nih-policy-update-annual-limit-applications-and-ai-use-grant-proposals); [Utah OSP](https://osp.utah.edu/news/nih-not-od-25-132.php)
- ERC Scientific Council (24 Mar 2026): guidelines for evaluators rest on "non-delegation of the evaluation task" and "strict protection of confidentiality." Evaluators may not use AI to summarize proposals, assess merit or draft evaluations, and may not upload proposal content to external AI. Language polishing of reports and general searches are allowed. A separate ERC position covers applicants (content not retrieved). — [ERC news](https://erc.europa.eu/news-events/news/erc-clarifies-limits-ai-use-grant-evaluation); [EU-Büro BMBF](https://www.eubuero.de/en/news-erc-2026-04-15-4535.html); background [ERC "AI in science" 2023](https://erc.europa.eu/sites/default/files/2023-12/AI_in_science.pdf)
- An AcademicJobs headline refers to an "ERC policy reversal backlash leads to rule scrap". Its content was not verified and it may concern a different rule. — [AcademicJobs](https://www.academicjobs.com/eu/research-publication-news/erc-policy-reversal-backlash-leads-to-rule-scrap-or-academicjobs-15629)
- Peer review in CS: an ICML 2026 randomized experiment and survey studies LLM use in reviewing. Some venues prohibit reviewer LLM use outright. — [arXiv 2609.19420](https://arxiv.org/pdf/2609.19420)
- Vietnam: no official Ministry of Science and Technology guidance on AI in research publishing was found. The Ministry was assigned to draft an AI Law for the National Assembly in 2025 (general AI law, not specific to research). Lao Động reports that plagiarism or using AI to fabricate research data may lead to a ban from research activity; the legal basis was not verified. Vietnamese academic papers discuss responsible AI use in publishing. — [LSVN, AI Law](https://lsvn.vn/nghien-cuu-xay-dung-luat-tri-tue-nhan-tao-de-trinh-quoc-hoi-trong-nam-2025-a163074.html); [Lao Động](https://news.laodong.vn/cong-nghe/dung-ai-tao-du-lieu-gia-nha-nghien-cuu-co-the-bi-cam-hoat-dong-vo-thoi-han-1708103.ldo); [JSHOU paper on responsible AI in research](https://jshou.edu.vn/houjs/article/view/666)

### Inferences
- A feature-level "AI use log" that produces a disclosure statement matches what every major publisher requires (disclosure, human accountability). Confidentiality rules for reviewers mean any AI review feature must not send manuscript content to external models.
- Rules on images are stricter than rules on text across publishers.

### Gaps
- ICMJE's current wording on AI-assisted technologies was not retrieved. From background knowledge (unverified): ICMJE updated its recommendations in 2023 to require disclosure and to exclude AI from authorship.
- Science (AAAS) policy text was not retrieved. Background knowledge (unverified): Science moved in late 2023 from a ban to allowing disclosed use, while still banning AI-generated images without editor permission.
- Whether Vietnam's AI Law (status late 2026) contains research-specific provisions is unknown.
- The ERC applicant-side position and the reported "rule scrap" are unclear.

## Q5. AI detection tools (Turnitin, iThenticate 2.0, GPTZero): reliability and bias against non-native writers

### Takeaway
Independent evidence (Liang et al., 2023) shows that common GPT detectors flagged most non-native English essays as AI-written. Turnitin claims its own detector shows no significant bias for texts over 300 words, but universities including Vanderbilt and Curtin (from Jan 2026) have disabled it. Detector scores should not be treated as proof.

### Cited Findings
- Liang et al. 2023 (*Patterns*): 7 detectors misclassified 61.3% of 91 TOEFL essays as AI-written (average false-positive rate) but classified US 8th-grade essays almost perfectly. 97.8% of the TOEFL essays were flagged by at least one detector and 19.8% by all seven. The cause is low perplexity (less lexical and syntactic variety). After GPT-4 rewording to sound more native, only 1.1% were unanimously flagged. — [arXiv 2304.02819](https://arxiv.org/html/2304.02819v3); [PMC version](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/); [Stanford HAI](https://hai.stanford.edu/news/ai-detectors-biased-against-non-native-english-writers)
- Turnitin (vendor claims): document-level false-positive rate under 1% for documents with at least 20% AI writing; sentence-level about 4%. The minimum length was raised to 300 words. Scores under 20% are shown with an asterisk. — [Turnitin blog: sentence FPR](https://www.turnitin.ca/blog/understanding-the-false-positive-rate-for-sentences-of-our-ai-writing-detection-capability); [Turnitin: false positives](https://www.turnitin.co.uk/blog/understanding-false-positives-within-our-ai-writing-detection-capabilities); [Higher Ed Dive](https://highereddive.com/news/turnitin-false-positives-AI-detector/652356)
- Turnitin's own research reports that differences between L2 and L1 writers' false-positive rates are small and not statistically significant for documents over 300 words. This is vendor research. — [Turnitin blog](https://www.turnitin.ca/blog/new-research-turnitin-s-ai-detector-shows-no-statistically-significant-bias-against-english-language-learners)
- Vanderbilt disabled Turnitin AI detection over false-positive concerns, and Curtin University disables it from 1 Jan 2026. — [popularai.org](https://www.popularai.org/p/these-turnitin-false-positives-in); [CASRAI: AI detection accuracy](https://www.casrai.org/guides/ai-detection-accuracy-higher-education)
- NIH says it uses AI-detection technology to enforce NOT-OD-25-132. — [UIC](https://grad.uic.edu/news-stories/nih-limits-ai-use-caps-grant-apps/)
- The Problematic Paper Screener cannot detect fluent chatbot text. It only catches leftover boilerplate. — [The Conversation via UGA](https://univ-grenoble-alpes.fr/news/the-conversation/the-conversation-problematic-paper-screener-trawling-for-fraud-in-the-scientific-literature--1547580.kjsp)

### Inferences
- Combined with Q3 (heavy AI use by non-native authors), detection-based enforcement risks penalizing exactly the group that gains most from language editing. Disclosure-based approaches are fairer than detection-based ones.

### Gaps
- No independent accuracy data for iThenticate 2.0 (the publisher-facing Turnitin product with AI detection) or for GPTZero in a 2025–2026 study was found.

## Q6. Known incidents 2024–2026: AI artifacts, hallucinated references, paper mills

### Takeaway
Fabricated references in the biomedical literature rose about 10-fold between 2023 and early 2026 (from 1 in 2,828 papers to 1 in 277). Most of these papers remain uncorrected. Leftover chatbot phrases appeared in more than 70 papers as of Jan 2025. Publishers have retracted works (including a Springer Nature book) over unverifiable references.

### Cited Findings
- Topaz et al., *Lancet* letter (reported May 2026), audited about 2.5 million PubMed papers. 1 in 277 papers from early 2026 cites a nonexistent paper, compared with 1 in 458 (2025) and 1 in 2,828 (2023). 91% of affected papers had only one or two fabricated references, and most have not been corrected or retracted. — [Retraction Watch 2026-05-07](https://retractionwatch.com/2026/05/07/one-in-277-pubmed-indexed-papers-in-2026-shows-fabricated-references-says-analysis/)
- A Nature analysis suggests tens of thousands of 2025 publications may contain invalid AI-generated references. Springer Nature retracted a book in which 25 of 46 references could not be verified. — [Enago Responsible AI](https://www.enago.com/responsible-ai-movement/resources/ai-generated-fake-references-scholarly-integrity) (secondary)
- About 1% of NeurIPS 2025 papers reportedly contained fabricated citations not caught by reviewers. This is a secondary claim and was not verified. — [acurio.ch](https://acurio.ch/en/ai-hallucinated-citations)
- Problematic Paper Screener: more than 70 papers with "Regenerate response" or "As an AI language model, I cannot…" (as of Jan 2025, "tip of the iceberg"). The screener has contributed to more than 1,000 retractions, mostly for tortured phrases and paper-mill content, and is now part of Signals. — [The Conversation via UGA](https://univ-grenoble-alpes.fr/news/the-conversation/the-conversation-problematic-paper-screener-trawling-for-fraud-in-the-scientific-literature--1547580.kjsp); [Cobb County Courier, Jan 2025](https://cobbcountycourier.com/2025/01/problematic-paper-screener-trawling-for-fraud-in-the-scientific-literature/)
- A proposal for full-text reference deposit as a safeguard against hallucinated citations. — [arXiv 2503.19848](https://arxiv.org/pdf/2503.19848)
- The surge in LLM-written CS surveys led arXiv to restrict them (Oct 2025). — [Decrypt](https://decrypt.co/347196/arxiv-blocks-ai-generated-survey-papers-flood-trashy-submissions)

### Inferences
- Automatic reference verification (DOI or Crossref resolution) before submission is an obvious, low-cost safeguard, and the incident data shows publishers are not yet catching these errors at scale.

### Gaps
- Leads from background knowledge, not verified this session: the Frontiers in Cell and Developmental Biology AI-generated rat figure retraction (Feb 2024), and the legal analogue Mata v. Avianca (2023, a lawyer sanctioned for ChatGPT-fabricated cases) along with later court sanctions. Paper mills specifically using LLMs (2025–2026 cases) were not documented with primary sources here.
