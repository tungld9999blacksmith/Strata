# Tools connecting a scientific manuscript to data, code, figures and the submission/integrity pipeline (as of Nov 2026)

> Method note: about 20 web searches and fetches on 2026-11-08. Items marked **[verified]** were confirmed in this session from the linked page or search result. Items marked **[prior knowledge, not re-verified]** come from well-known primary sources (DOIs, official sites). The URL is given, but the page was not re-fetched in this session, so the report writer should treat these as lower confidence. **Source-quality warning:** many search results came from `casrai.org` (guides, "compare" pages, "news" pages dated 2026). The original CASRAI organization closed in 2020. The domain now appears to host SEO-style content with internal inconsistencies, so claims sourced only from it are flagged as low confidence.

## 1. Reproducible / executable manuscripts: tools, how they keep numbers and figures in sync, adoption

### Takeaway
The working stack in 2026 is "text + code in one source, rendered to journal formats": Quarto (manuscript projects with notebook embeds), MyST/Jupyter Book 2 (with Curvenote as the commercial journal layer), R Markdown (older, being replaced by Quarto), and Manubot (Git-based). Hosted "executable article" efforts (eLife ERA, Code Ocean widgets, Binder) exist but never became mainstream. They show up as optional add-ons at a minority of journals, and I found no 2025–2026 evidence that the eLife ERA programme grew.

### Cited Findings
**Quarto (Posit)**
- Quarto "manuscripts" are a project type in which computational notebooks are both the source of the article and part of the published record. Output goes to several formats (HTML, PDF/LaTeX, MS Word), with links back to the computations. [verified] — [Quarto Manuscripts docs](https://quarto.org/docs/manuscripts/index.html)
- **Sync mechanism:** run the code in a labelled notebook cell, then pull the figure or table into the article with an `{{< embed >}}` shortcode that references the cell label. The rendered site gets an "Article Notebook" link. [verified] — [Quarto: Using Manuscripts](https://quarto.org/docs/manuscripts/components.html)
- Journal formats are installed as extensions, for example `quarto install extension quarto-journals/acs` and `quarto use template quarto-journals/jasa`. A list is kept on the Quarto "Journal Articles" extensions page. [verified] — [Quarto Manuscripts](https://quarto.org/docs/manuscripts)
- A community template (qmt) adds JATS XML output and MECA bundle creation for journal submission. [verified] — [github.com/d-morrison/qmt](https://github.com/d-morrison/qmt)
- The Notebooks Now! initiative (AGU-led) has Quarto submission templates for notebook-based submission. [verified, name only] — [Notebooks-Now submission-quarto-lite-r](https://github-redirect.dependabot.com/Notebooks-Now/submission-quarto-lite-r)
- Quarto is free and open source (MIT/GPL), and Quarto Pub hosting is free for public documents. [prior knowledge, not re-verified] — [quarto.org](https://quarto.org)

**MyST / Jupyter Book 2 / Curvenote**
- Jupyter Book 2 is now a distribution of the MyST Document Engine, so every JB2 book is also a MyST project. The SciPy 2025 paper describes the stack as a modular, web-native system for authoring and publishing computational narratives. [verified] — [Jupyter Book blog: 2025 Jupyter Book paper](https://jupyterbook.org/blog/posts/2025-10-17-jupyter-book-paper); [2i2c: Announcing Jupyter Book 2 alpha](https://2i2c.org/blog/jupyter-book-2/)
- JB2 was presented at FOSDEM 2026 (Angus Hollands), so the project is active in 2026. [verified] — [2i2c: FOSDEM 2026](https://2i2c.org/blog/fosdem-jupyter-book-2/)
- In 2024 the SciPy Proceedings adopted MyST Markdown and Curvenote to improve accessibility, interactivity and reproducibility. This is the best-documented journal-scale deployment. [verified] — [SciPy Proceedings: "Continuous Tools for Scientific Publishing"](https://proceedings.scipy.org/articles/NKVC9349)
- A MyST page says "over 400 scientific journals" are supported through templates (MyST → LaTeX/PDF/JATS). The page is undated, so treat the figure with caution. [verified, undated] — [MyST paper build](https://test-builds.readthedocs.io/en/mystmd/paper/)
- **Sync mechanism:** MyST lets an article embed or reference outputs from notebook cells by label, and exports to JATS, LaTeX, Word and the web from one source. [prior knowledge, not re-verified] — [mystmd.org](https://mystmd.org)
- Curvenote sells journal and society publishing (submission → MyST-based web articles, checks on submission). No 2026 pricing or journal count was found. [gap; see below] — [curvenote.com](https://curvenote.com)

**R Markdown / knitr**
- R Markdown inline code (`` `r x` ``) puts computed numbers into the text, so reported statistics are regenerated whenever the document is knit. The `rticles` package provides journal templates. Posit now positions Quarto as the successor. [prior knowledge, not re-verified] — [rmarkdown.rstudio.com](https://rmarkdown.rstudio.com); [rticles](https://github.com/rstudio/rticles)

**Manubot**
- Manubot (Himmelstein et al., 2019, *PLoS Comput Biol*) writes manuscripts in Markdown on GitHub. Continuous integration rebuilds HTML/PDF on each commit and cites by persistent identifier (DOI, PMID, arXiv, URL). Every change carries Git provenance. [prior knowledge, not re-verified] — [Himmelstein et al. 2019, doi:10.1371/journal.pcbi.1007128](https://doi.org/10.1371/journal.pcbi.1007128)

**Code Ocean**
- Code Ocean "compute capsules" (code + data + environment, runnable in the cloud) have been integrated with journals since about 2018: Cambridge University Press (PSRM was the first CUP journal, with an embedded widget on Cambridge Core), the Silverchair platform widget (2018), AACR journals, Sage (code linked to the article) and BMC Bioinformatics (pilot). [verified; most announcements 2018–2021] — [Silverchair news](https://www.silverchair.com/news/code-ocean-joins-the-silverchair-universe/); [AACR integrates with Code Ocean](https://www.einpresswire.com/article/517903219/aacr-integrates-with-code-ocean); [Sage: What is Code Ocean](https://journalssolutions.sagepub.com/support/solutions/articles/7000090632-what-is-code-ocean-); [BMC Bioinformatics pilot](https://bmcbioinformatics.biomedcentral.com/code-ocean-pilot)
- Springer Nature extended the partnership across Nature Portfolio and launched an "Open Science Library" of curated, ready-to-run capsules from Nature journals. Authors can also give GitHub/Zenodo code details in the submission system. [verified, ~2021–2022] — [Springer Nature press release](https://group.springernature.com/de/group/media/press-releases/code-ocean-expands-across-nature-portfolio/27688688); [Code Ocean–Nature partnership](https://codeocean.com/resources/nature-partnership)
- Code Ocean's current marketing targets universities and biopharma ("rapid cloud setup and research integrity with no platform lock-in"), which suggests a pivot away from journal widgets as the main business. [verified page exists; inference about pivot is mine] — [Code Ocean: Universities](https://codeocean.com/solutions/universities)

**eLife Executable Research Article (ERA) / Stencila**
- eLife launched ERAs, built with Stencila on an open-source stack, in August 2020 so authors could publish a computationally reproducible version of a published paper. A 2021 "next phase" roadmap aimed to extend ERA to more authors and publishers. ERA supported R Markdown and Python. [verified; latest primary item is 2021] — [eLife press release](https://elifesciences.org/for-the-press/eb096af1/elife-launches-executable-research-articles-for-publishing-computationally-reproducible-results); [eLife & Stencila roadmap](https://elifesciences.org/for-the-press/2b653a68/elife-and-stencila-announce-roadmap-for-bringing-reproducible-publishing-to-more-authors); [Announcing next phase of ERA](https://elifesciences.org/labs/a04d2b80/announcing-the-next-phase-of-executable-research-articles)
- No announcement that ERA was discontinued was found, and no ERA activity from 2023–2026 was found either. Stencila's R schema package was built in June 2026, so the codebase is still maintained. [verified signal only] — [stencila.r-universe.dev](https://stencila.r-universe.dev/api/packages/stencilaschema)

**Binder / Observable**
- mybinder.org (Project Jupyter) builds a Docker image from a public repository (`requirements.txt`, `environment.yml`, etc.) and launches a temporary Jupyter session. It is free, sessions are temporary, and resources are limited. It is widely used as a "Launch Binder" badge in papers and READMEs. [prior knowledge, not re-verified] — [mybinder.org](https://mybinder.org); [Project Jupyter et al. 2018, SciPy Proc.](https://doi.org/10.25080/Majora-4af1f417-011)
- Observable (reactive JavaScript notebooks; Observable Framework for data apps) is used for interactive figures in data journalism and dashboards, but rarely as a journal-article format. [prior knowledge, not re-verified] — [observablehq.com](https://observablehq.com)

### Inferences
- In all of these tools, figures and numbers stay in sync because the article source references computed outputs (cell labels, inline code, embed shortcodes) instead of pasted values. The link is lost when authors export to Word/PDF and submit to Editorial Manager or ScholarOne, which accept static files. That export step is the main gap between "reproducible manuscript" and the "submission pipeline".
- Hosted executable articles (ERA, Code Ocean widgets) depend on publisher integration and have stalled. The lighter option, open-source authoring tools that produce journal formats (Quarto, MyST, plus Zenodo/Software Heritage archiving), is what is actually spreading.
- Adoption is concentrated in computational fields (stats, bioinformatics, geoscience via AGU Notebooks Now!, SciPy). Wet-lab and clinical authors still mostly write in Word or Overleaf.

### Gaps
- No quantitative adoption figures (for example, the share of published papers made with Quarto or R Markdown) were found for 2024–2026.
- Curvenote's 2026 journal client list and pricing, and Code Ocean's 2025–2026 journal partnerships and pricing, were not found.
- The current (2026) status of eLife ERA could not be confirmed. The last primary-source update is 2021.

---

## 2. Data/code archiving and provenance (OSF, Zenodo, Figshare, Dryad, Software Heritage, DVC, MLflow/W&B, ELNs) and data availability compliance

### Takeaway
Generalist repositories are cheap or free and hand out DOIs (Zenodo 50 GB per record free; Figshare 20 GB free; Dryad charges a fee unless an institution or publisher sponsors the author). Data availability statements (DAS) without a deposit are routinely ignored: in one study only 6.8% of authors who promised data "on request" actually supplied it. ML papers rely on experiment trackers (MLflow, W&B) that are not connected to publishing infrastructure.

### Cited Findings
**Repositories**
- **Zenodo** (CERN/OpenAIRE): free; up to 50 GB per record with a maximum of 100 files; larger quotas granted case by case. [verified] — [Zenodo support: size limitations](https://support.zenodo.org/help/en-gb/1-upload-deposit/80-what-are-the-size-limitations-of-zenodo)
- Zenodo has a GitHub integration that mints a DOI for each GitHub release. This is the standard way to make software citable. [prior knowledge, not re-verified] — [Zenodo GitHub docs](https://help.zenodo.org/docs/github/)
- **Figshare:** default limit of 20 GB; larger files up to 5 TB through a support ticket (NIH NCCIH listing). [verified] — [NCCIH preferred repositories](https://www.nccih.nih.gov/grants/policies/data-management-and-sharing-policy/preferred-repositories)
- **Dryad:** charges a Data Publishing Charge (sponsored for authors at partner institutions, publishers or societies, usually up to 10 GB). A large-dataset fee schedule took effect on 6 May 2025 (for example, $259 for 10–50 GB on the costs page). Third-party pages give conflicting figures, so verify on the live page. Dryad published its 2025 annual report in August 2026 and has a partnership with openRxiv. [verified, with conflict noted] — [Dryad costs](https://datadryad.org/costs); [Dryad 2025 annual report](https://blog.datadryad.org/2026/08/26/dryad-releases-2025-annual-report-enhanced-service-robust-partnerships-and-rising-data-publications/); [Dryad partnerships](https://blog.datadryad.org/category/partnerships/)
- **OSF** (Center for Open Science): free projects, preregistrations and preprints. Since 2020 it has storage caps (5 GB private / 50 GB public per project). [prior knowledge, not re-verified] — [OSF storage caps](https://help.osf.io/article/137-osf-storage-caps)
- **Software Heritage** (Inria/UNESCO): archives public source code (more than 20 billion unique source files) and gives SWHIDs, which are intrinsic identifiers for exact code versions and became ISO/IEC 18670 in 2025. Some journals (e.g., IPOL, JOSS references) cite SWHIDs. [prior knowledge, not re-verified; ISO status should be checked] — [softwareheritage.org](https://www.softwareheritage.org); [SWHID spec](https://www.swhid.org)

**Provenance and ML tooling**
- **DVC** (open source; maker iterative.ai) versions data and pipelines next to Git. **MLflow** (open source, Databricks) and **Weights & Biases** (SaaS; free for academics/personal use, paid team tiers; acquired by CoreWeave in 2025) track experiments, hyperparameters and artifacts. None of them links natively to a manuscript or journal. [prior knowledge, not re-verified] — [dvc.org](https://dvc.org); [mlflow.org](https://mlflow.org); [wandb.ai](https://wandb.ai)
- **ELNs:** Benchling (commercial; free academic tier), LabArchives (commercial, institutional licences), eLabFTW (open source, self-hosted; Deltablot offers paid hosting). These record wet-lab provenance, but export to manuscripts is manual (PDF or ZIP). [prior knowledge, not re-verified] — [benchling.com](https://www.benchling.com); [labarchives.com](https://www.labarchives.com); [elabftw.net](https://www.elabftw.net)

**Data availability statements: compliance evidence**
- Gabelica, Bojčić & Puljak (2022, *J Clin Epidemiol*) studied 3,556 articles from 333 BMC journals published in January 2019. 3,416 had a DAS, and 1,792 said data were available on request. When the authors asked for the data, 1,669 (93%) did not respond or declined, 254 (14%) responded, and **123 (6.8%) provided the data**. Compliance was no better than for papers with no DAS. [verified] — [Europe PMC record, doi:10.1016/j.jclinepi.2022.05.019](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1016/j.jclinepi.2022.05.019&resultType=core&format=json)
- A BMJ commentary argues that "available on reasonable request" data are rarely provided and that journals should require specific commitments. [verified] — [BMJ 2022;380:o3047](https://www.bmj.com/content/380/bmj.o3047.full.pdf)
- UKRI's Common Principles require a DAS for publicly funded UK research. A claim that funders increasingly treat "on request" as non-compliant comes only from casrai.org, so it is low confidence. — [casrai.org DAS templates (low confidence)](https://casrai.org/news/data-availability-statement-templates)
- Since 25 January 2023, the NIH Data Management and Sharing Policy requires a data management and sharing plan for all NIH-funded research that generates scientific data. [prior knowledge, not re-verified] — [NIH DMS policy](https://sharing.nih.gov/data-management-and-sharing-policy)

### Inferences
- A DAS is a promise, not evidence. A tool that checks whether DAS links resolve, whether the DOIs exist, and whether the deposited files match the figures would fill a clear gap. Reporting checkers such as SciScore check rigor text, not deposit integrity.
- In ML papers, provenance lives in W&B/MLflow runs that are usually private. Nothing standard links a paper's table cell to the run that produced it.

### Gaps
- No 2025–2026 large-scale DAS compliance study was found. Gabelica 2022 (data from 2019) is still the most cited.
- Current (2026) OSF caps, W&B academic pricing and Benchling academic terms were not re-verified.

---

## 3. Pre-submission and editorial integrity checks (plagiarism, images, statistics, reporting, references, paper mills)

### Takeaway
Integrity screening is now an industrialized, publisher-side layer: Crossref Similarity Check (iThenticate v2 with AI-writing detection), image tools (Proofig, Imagetwin) built into Editorial Manager, and the STM Integrity Hub (more than 35 publishers, about 125k manuscripts screened a month, about 1,000 suspected paper-mill submissions caught a month). Author-side pre-submission checkers (statcheck, SciScore, Penelope) exist but are fragmented. Vendor accuracy claims are mostly not independently audited.

### Cited Findings
**Plagiarism / text similarity**
- Crossref Similarity Check runs on Turnitin's iThenticate. Crossref announced a new similarity report and a free preview of AI-writing detection for iThenticate v2 users from 1 November 2023. At the time, the AI detector was not integrated with manuscript tracking systems, and admins could switch it off. [verified] — [Crossref blog](https://crossref.org/blog/similarity-check-update-a-new-similarity-report-and-ai-writing-detection-tool-soon-to-be-available-to-ithenticate-v2-users)
- By 2025, institutions were reporting AI-writing detection and "AI paraphrasing detection" live in iThenticate v2 (Weizmann, May 2025; CSIC's updated platform from 12 December 2025). Maastricht warns that the AI percentage is computed separately from the similarity score and "cannot prove" AI use. [verified] — [Weizmann library](https://weizmann.libguides.com/blog/iThenticate-Upgrade-to-Version-2); [CSIC](https://bibliotecas.csic.es/en/iThenticate.html); [Maastricht UL](https://library.maastrichtuniversity.nl/apps-tools/similarity-check/)

**Image integrity**
- **Proofig AI:** used by the *Science* journals. In January 2026 it announced a partnership with Aries Systems to run Proofig screening inside Editorial Manager. It checks duplication/reuse, manipulation, image plagiarism and AI-generated images, and now also graphs, charts and plots. It has expanded into "Octym" (full manuscript review) and "PubShield" (an institutional hub combining several checks). [verified, vendor sources] — [Proofig–Aries partnership](https://www.proofig.com/news/aries-systems-and-proofig-ai-partner-to-automate-image-integrity-checks-in-the-editorial-workflow/); [Proofig graphs/charts](https://www.proofig.com/news/image-integrity-moves-beyond-the-life-sciences-proofig-ai-now-detects-graphs-charts-diagrams-and-plots/); [Lab Manager: Science journals adopt Proofig](https://www.labmanager.com/science-journals-adopt-proofig-software-31601); [Proofig for publishers](https://www.proofig.com/proofig-for-publishers/)
- Proofig–MDPI partnership. [verified, vendor] — [Proofig news: MDPI](https://www.proofig.com/news/proofig-ai-joins-mdpi-to-safeguard-research-integrity-with-ai-powered-image-proofing/)
- Taylor & Francis has trialled image-duplication software. [verified headline] — [Research Professional News](https://www.researchprofessionalnews.com/?p=444570)
- **Imagetwin** (Austria/Germany): a claim that ASM adopted it after an mBio pilot (2,627 manuscripts screened, 3.9% flagged) comes from casrai.org and is not verified against mBio. — [casrai.org (low confidence)](https://casrai.org/news/ai-image-integrity-screening-mdpi-asm-adoption)
- FigCheck: no 2025–2026 information was found (see Gaps).

**Paper mills / STM Integrity Hub**
- The STM Integrity Hub launched in April 2022. It started with detecting simultaneous duplicate submissions and added a paper-mill detection tool that combines in-house and third-party signals to alert integrity staff. [verified] — [Springer Nature: Tackling paper mills](https://www.springernature.com/gp/advancing-discovery/springboard/blog/blogposts-trust-integrity/tackling-paper-mills-and-bogus-research/20352610)
- A January 2026 STM/Research Consulting report says publisher efforts intercept about 1,000 paper-mill submissions a month and calls for more scale. Another STM-related item gives more than 35 publishers using the Hub and more than 125,000 manuscripts screened per month (date of that item unconfirmed). [verified via THE] — [Times Higher Education](https://www.timeshighereducation.com/news/unseen-efforts-catch-paper-mill-outputs-bear-fruit)
- Clear Skies "Papermill Alarm" and other commercial mill detectors were not covered by search results in this session (see Gaps).

**Statistics checks**
- statcheck (Nuijten et al., 2016) recomputes p-values from reported APA-style test statistics. Across about 250,000 p-values in psychology (1985–2013), half of the papers had at least one inconsistency and about 1 in 8 had a gross inconsistency that could change the conclusion. Free as an R package and web app. [prior knowledge, not re-verified] — [Nuijten et al. 2016, doi:10.3758/s13428-015-0664-2](https://doi.org/10.3758/s13428-015-0664-2); [statcheck.io](https://statcheck.io)
- GRIM (Brown & Heathers, 2017) checks whether reported means are possible given the sample size and integer data. SPRITE (Heathers et al., 2018) reconstructs possible samples from mean, SD and n. Both are free, mostly used by integrity sleuths. [prior knowledge, not re-verified] — [GRIM, doi:10.1177/1948550616673876](https://doi.org/10.1177/1948550616673876); [SPRITE preprint, doi:10.7287/peerj.preprints.26968v1](https://doi.org/10.7287/peerj.preprints.26968v1)

**Reporting-guideline and rigor checkers**
- **SciScore** text-mines methods sections against rigor and reproducibility criteria (RRIDs, blinding, randomization and others). FASEB journals put it into submission in February 2023, and Integra added it to the EditorialPilot screening platform in December 2025. [verified] — [RRID news: FASEB](https://www.rrids.org/news/2023/2/27/faseb-journals-now-provide-researchers-with-sciscore-tool-to-improve-rigor-and-reproducibility-monday-february-27-2023); [Integra–SciScore](https://editorialpilot.integranxt.com/press-releases/integra-and-sciscore-partner-to-enhance-research-rigor-and-editorial-efficiency-in-scientific-publishing/)
- **Penelope.ai** (James Harwood) is an author-facing pre-submission checker for reporting items, statistics and data-deposit presence. The UKSG profile dates from 2017. [verified, old] — [UKSG Insights](https://insights.uksg.org/articles/335)
- **EQUATOR Network** keeps the reporting-guideline library (CONSORT, PRISMA, STROBE, ARRIVE and others). CONSORT 2025 and SPIRIT 2025 updates were published in 2025. [prior knowledge, not re-verified] — [equator-network.org](https://www.equator-network.org); [CONSORT 2025, BMJ](https://www.bmj.com/content/389/bmj-2024-081123)

**Reference checkers**
- Retraction checks: Zotero flags retracted items using Retraction Watch data. Crossref has made the Retraction Watch database openly available since 2023. Reference-format and existence checks (needed because of LLM-hallucinated citations) are usually done with Crossref metadata lookups (e.g., Edifix by Inera, now Wiley). [prior knowledge, not re-verified] — [Crossref acquires Retraction Watch data (2023)](https://www.crossref.org/blog/news-crossref-and-retraction-watch/); [Zotero retraction alerts](https://www.zotero.org/blog/retracted-item-notifications/); [Edifix](https://www.edifix.com)

### Inferences
- The integrity stack is almost entirely publisher-side and post-submission. Authors find out about problems (duplicate images, p-value errors, DAS gaps) only at desk review. An author-side "pre-flight" that runs the same classes of checks before submission is underserved; Penelope and SciScore are small players.
- Integrity tools increasingly ship as add-ons inside the submission system (Proofig in Editorial Manager, SciScore in EditorialPilot), so the submission platform is the natural integration point.
- The detection tools give probabilistic flags, and publishers describe them as aids to human editors. Any product should present them as evidence for a human decision, not as verdicts.

### Gaps
- No independent 2024–2026 accuracy benchmarks were found for Proofig, Imagetwin or iThenticate AI detection.
- Pricing for Proofig, Imagetwin and SciScore was not found (enterprise / quote-based).
- No current information was found on FigCheck or Clear Skies Papermill Alarm, and nothing was found on journal-format checking tools (e.g., automated author-guideline compliance checks).

---

## 4. Submission systems, preprints, identifiers (ORCID, CRediT, DOIs), Vietnam/OJS, reformatting pain

### Takeaway
Submission still runs through a few platforms: Editorial Manager (Aries/Elsevier, more than 5,000 publications), ScholarOne (Clarivate), and OJS (PKP, open source, used by tens of thousands of journals; Indonesia holds about 45% of installs). Vietnam's national aggregator VJOL runs on OJS. Preprint governance changed in 2025: bioRxiv and medRxiv moved to openRxiv, and arXiv CS now requires peer review for review and position papers. ORCID, CRediT and DOIs are the standard identifier layer.

### Cited Findings
**Submission systems**
- Editorial Manager is made by Aries Systems (an Elsevier company since 2018). Aries says more than 5,000 publications use it. [verified, vendor claim] — [Aries: Editorial Manager](https://ariessys.com/software/editorial-manager/)
- ScholarOne Manuscripts (Clarivate): user reviews call the interface "clunky and outdated". A 2026 news item reports a 33% rise in submissions on ScholarOne, but the source is a low-quality aggregator. [verified review; surge figure low confidence] — [Capterra reviews](https://www.capterra.com/p/234422/ScholarOne/reviews/); [AcademicJobs (low confidence)](https://www.academicjobs.com/SO/higher-education-news/2026-journal-submissions-surge-33percent-on-scholarone-or-academicjobs-26524)
- No reliable market-share split between Editorial Manager and ScholarOne was found. Datanyze's "<0.01%" figure is implausible. [verified absence] — [Datanyze](https://www.datanyze.com/market-share/other-vertical-industries-software--437/scholarone-manuscripts-market-share)

**OJS and Vietnam**
- PKP cites Beacon data from 2022: about 44,000 journals use OJS, 19,997 of them in Indonesia, and more than 5,000 still run old versions. A 2022 study found 11,535 Indonesian OJS journals, about 45% of the 25,671 analysed. [verified] — [PKP: Country Feature, ORCID and OJS in Indonesia](https://pkp.sfu.ca/?p=10561); [PKP OJS workshops Indonesia 2025](https://pkp.sfu.ca/2025/03/05/ojs-workshops-indonesia/)
- **VJOL (Vietnam Journals Online)** is run by NASTIS (National Agency for Science and Technology Information and Statistics, Ministry of Science and Technology). Its pages credit the "Platform and Workflow by OJS/PKP", and member journals have their own OJS paths (e.g., `vjol.info.vn/hcmuafe`, `/hufi`, `/jshe`, `/VSS`). [verified] — [VJOL JSHE indexing page](https://vjol.info.vn/jshe/en/JournalIndexing/); [VJOL VSS issue](https://vjol.vista.gov.vn/VSS/en/issue/view/8756)
- The claims that VJOL "lists several hundred journals" and migrated to OJS 3.5 in 2026, with `vjol.vista.gov.vn` as a backend/API domain, come from a casrai.org guide and are low confidence. Both domains (`vjol.info.vn`, `vjol.vista.gov.vn`) do serve journal archives. — [casrai.org VJOL guide (low confidence)](https://casrai.org/guides/vjol-vietnam-journals-online-guide)

**Preprint servers**
- arXiv CS (blog post, 31 October 2025): review articles and position papers must already be accepted at a peer-reviewed journal or conference before submission; workshop review generally does not count. The cause was a flood of low-quality, often AI-generated surveys that volunteer moderators could not handle. Research papers are unaffected, and other categories may follow. [verified] — [arXiv blog](https://blog.arxiv.org/?p=1740); [404 Media](https://www.404media.co/arxiv-changes-rules-after-getting-spammed-with-ai-generated-research-papers/)
- bioRxiv and medRxiv moved from CSHL to the independent nonprofit openRxiv on 11 March 2025. Claims of a new DOI prefix (10.64898) from December 2025 and a January 2026 licence-loosening policy come only from casrai.org (low confidence). [governance change: prior knowledge consistent with search; details low confidence] — [casrai.org medRxiv guide (low confidence)](https://casrai.org/guides/medrxiv-explained)
- Research Square (Springer Nature; "In Review" preprints linked to journal submission) and SSRN (Elsevier) are publisher-owned preprint servers attached to their submission systems. [prior knowledge, not re-verified] — [researchsquare.com](https://www.researchsquare.com); [ssrn.com](https://www.ssrn.com)
- HHMI's preprint policy took effect on 1 January 2026; per a third-party source, a revised preprint is required after substantial revision. [low confidence] — [journalmetrics.org](https://www.journalmetrics.org/blog/medrxiv-preprint-mandates-clinical-authors-2026)

**Identifiers**
- ORCID: free persistent researcher IDs. Editorial Manager, ScholarOne and OJS (via the ORCID plugin) can collect authenticated iDs, and many publishers require them for corresponding authors. [prior knowledge, not re-verified] — [orcid.org](https://orcid.org); [PKP ORCID plugin](https://pkp.sfu.ca/?p=10561)
- CRediT (Contributor Roles Taxonomy): 14 roles, formalized as ANSI/NISO Z39.104-2022, and supported in JATS and in major submission systems. [prior knowledge, not re-verified] — [NISO CRediT](https://www.niso.org/publications/z39104-2022-credit); [credit.niso.org](https://credit.niso.org)
- DOIs come from Crossref (articles, preprints, peer reviews) and DataCite (datasets, software via Zenodo, Figshare, Dryad). [prior knowledge, not re-verified] — [crossref.org](https://www.crossref.org); [datacite.org](https://datacite.org)

**Reformatting pain**
- LeBlanc et al. (2019, PLoS ONE, "Scientific sinkhole: the pernicious price of formatting") surveyed researchers and journal guidelines. They estimated that formatting costs about 14 hours per manuscript and found that most journals impose specific formatting at first submission. [prior knowledge, NOT verified; check the exact figures before citing] — [doi:10.1371/journal.pone.0223976](https://doi.org/10.1371/journal.pone.0223976)
- "Format-free submission" policies (e.g., Elsevier "Your Paper Your Way", and similar policies at some Wiley and Springer Nature journals) accept any reasonable format at first submission. [prior knowledge, not re-verified] — [Elsevier: Your Paper Your Way](https://www.elsevier.com/researcher/author/policies-and-guidelines/your-paper-your-way)

### Inferences
- Every submission system re-collects the same metadata (authors, ORCID, CRediT, funding, DAS, ethics), and authors re-key it for each journal. A single source of manuscript metadata that exports JATS or MECA would remove much of the friction. MyST, Quarto (qmt) and Manubot already produce JATS/MECA.
- Vietnamese journals are mostly on OJS through VJOL or their own installs. OJS has public APIs and plugins (ORCID, Crossref DOI, Similarity Check via iThenticate plugin), so OJS is the realistic integration target in Vietnam. Editorial Manager and ScholarOne are not.

### Gaps
- The number of VJOL member journals and the count of Vietnamese OJS journals were not confirmed from a primary source.
- No study of Vietnamese submission practices (for example, use of Similarity Check by Vietnamese journals) was found.
- The LeBlanc reformatting-cost figures need verification.

---

## 5. Evidence on reproducibility problems and paper-mill / image-manipulation trends (2024–2026)

### Takeaway
Shared code and notebooks mostly fail to run as published: about 24% of Jupyter notebooks run without error and about 4% reproduce their results (Pimentel 2019), and 74% of Dataverse R files fail on first run (Trisovic 2022). Retractions are dominated by paper-mill cases, especially the more than 11,000 former Hindawi papers. Detection is scaling (about 1,000 mill submissions intercepted per month in 2026), but it is an arms race.

### Cited Findings
- **Trisovic et al. (2022, *Scientific Data*):** more than 2,000 replication datasets with over 9,000 unique R files (2010–2020) from Harvard Dataverse. **74% of R files failed** to complete without error on first execution, and **56% still failed** after automated code cleaning. Many errors could be avoided with good coding practice. [verified] — [arXiv 2103.12793](https://arxiv.org/pdf/2103.12793); [DOAJ record, doi:10.1038/s41597-022-01143-6](https://doaj.org/article/57bc189d9c264cf6b2fa8def023772c9)
- **Pimentel et al. (2019, MSR):** studied about 1.4 million Jupyter notebooks from GitHub. Of the notebooks attempted, **about 24% executed without errors** and **about 4% produced the same results**. The 1.4M corpus is [verified]; the 24.11% / 4.03% figures are [prior knowledge, not re-verified; check against the paper] — [Pimentel et al. 2019, doi:10.1109/MSR.2019.00077](https://doi.org/10.1109/MSR.2019.00077); extended version [EMSE 2021, doi:10.1007/s10664-021-09961-9](https://doi.org/10.1007/s10664-021-09961-9)
- **Hindawi/Wiley:** Hindawi announced in 2023 that it would retract 8,000 articles for paper-mill activity, and Wiley has since retracted more than 11,000 papers from former Hindawi journals. More than 10,000 retraction notices were issued in 2023, mostly Hindawi. [verified via Retraction Watch and a secondary summary of Nature] — [Retraction Watch](https://retractionwatch.com/2025/03/31/wiley-international-wound-journal-retracts-over-200-more-papers); [3 Quarks Daily summarizing Nature](https://3quarksdaily.com/?p=274201)
- Wiley's *International Wound Journal* retracted 242 papers in 2025 over manipulated peer review (not a Hindawi title). [verified] — [Retraction Watch, 31 Mar 2025](https://retractionwatch.com/2025/03/31/wiley-international-wound-journal-retracts-over-200-more-papers)
- A 2026 preprint ("How Ten Publishers Retract Research") analysed 46,087 retractions in the Retraction Watch database (1997–2026). Normalized rates range from about 4 per 10,000 publications (Elsevier) to about 320 per 10,000 (Hindawi). [verified] — [arXiv 2602.19197](https://arxiv.org/html/2602.19197)
- STM/Research Consulting (January 2026): about 1,000 paper-mill submissions are intercepted each month. Mills adapt once detection methods become known. [verified] — [THE](https://www.timeshighereducation.com/news/unseen-efforts-catch-paper-mill-outputs-bear-fruit)
- arXiv's October 2025 CS rule is a direct response to mass AI-generated surveys, a new "mill-like" failure mode at preprint servers. [verified] — [arXiv blog](https://blog.arxiv.org/?p=1740)
- Claims that 2025 had "the highest retraction rate ever" and that the Retraction Watch database passed 60,000 entries come from casrai.org and are internally inconsistent, so do not use them without checking. — [casrai.org (low confidence)](https://casrai.org/news/paper-mills-tortured-phrases-integrity-crisis-2026)

### Inferences
- The two failure modes reinforce each other. Honest work is often not reproducible (broken code and environments), and fraudulent work exploits the fact that nobody re-runs anything. A system that keeps a verifiable chain from data/code snapshot → figure → manuscript claim serves both reproducibility and integrity.
- Image-integrity and paper-mill tools have moved from pilots (2020–2022) to embedded workflow (2025–2026: Proofig in Editorial Manager, STM Hub at more than 35 publishers). Integrity evidence is now an expected part of submission.

### Gaps
- No 2025–2026 replication of the Pimentel or Trisovic studies was found (for example, notebook reproducibility with LLM-era tooling).
- No authoritative 2025 global retraction count (for example, a Nature 2025 analysis) was confirmed in this session.
- Vietnam-specific integrity data (retractions involving Vietnamese authors, paper-mill exposure) was not found.
