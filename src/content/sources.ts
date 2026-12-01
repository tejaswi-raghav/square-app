/**
 * Scientific source registry. Every factual claim on the site cites an id from this list.
 * tests/content.test.ts fails the build if a citation points to a missing id.
 *
 * `kind` says what sort of evidence it is, so readers can weigh it:
 *  review      systematic review or meta-analysis
 *  trial       a single randomised or feasibility trial
 *  guideline   official clinical guideline
 *  government  government programme page or report
 *  science     narrative scientific review (mechanism, biology)
 *  report      news or secondary report of official data
 */
export type SourceKind = "review" | "trial" | "guideline" | "government" | "science" | "report";

export interface Source {
  id: string;
  title: string;
  publisher: string;
  year: number;
  url: string;
  kind: SourceKind;
  /** True when the original title was not checked and this is our description of the work. */
  descriptive?: boolean;
  /** What we use it for on this site, in plain words. */
  supports: string;
}

export const sources: Source[] = [
  {
    id: "benowitz-2010",
    title: "Nicotine addiction",
    publisher: "New England Journal of Medicine (Benowitz)",
    year: 2010,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2928221",
    kind: "science",
    supports: "Nicotine use is sustained by mood effects and by relief of withdrawal; addiction to nicotine drives continued tobacco use.",
  },
  {
    id: "prochaska-benowitz-2016",
    title: "The past, present, and future of nicotine addiction therapy",
    publisher: "Annual Review of Medicine (Prochaska & Benowitz)",
    year: 2016,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5117107",
    kind: "science",
    supports: "Nicotine addiction is sustained both by pleasure and arousal and by avoiding withdrawal.",
  },
  {
    id: "wilkerson-a4b2",
    title: "Advances in the in vitro and in vivo pharmacology of alpha4beta2 nicotinic receptor positive allosteric modulators",
    publisher: "Neuropharmacology (Wilkerson et al.)",
    year: 2020,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7113117",
    kind: "science",
    supports: "Nicotinic receptors are built from five subunits; α4β2 receptors assemble as (α4)2(β2)3 high-sensitivity and (α4)3(β2)2 low-sensitivity forms and sit on midbrain dopamine neurons.",
  },
  {
    id: "frontiers-2025-nachr",
    title: "Nicotine and neuronal nicotinic acetylcholine receptors: unraveling the mechanisms of nicotine addiction",
    publisher: "Frontiers in Neuroscience",
    year: 2025,
    url: "https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2025.1670883/pdf",
    kind: "science",
    supports: "Nicotine binding at α4β2 raises firing of dopamine neurons in the ventral tegmental area and activates the mesolimbic dopamine system.",
  },
  {
    id: "cochrane-partial-agonists",
    title: "Nicotine receptor partial agonists for smoking cessation",
    publisher: "Cochrane Database of Systematic Reviews",
    year: 2023,
    url: "https://cochranelibrary.com/cdsr/doi/10.1002/14651858.CD006103.pub9/pdf/CDSR/CD006103/CD006103_abstract.pdf",
    kind: "review",
    supports: "Varenicline vs placebo RR 2.32 (2.15–2.51), high certainty; cytisine vs placebo RR 1.30 (1.15–1.47), moderate; cytisine vs varenicline RR 1.00 (0.79–1.26), low.",
  },
  {
    id: "cochrane-slt-2025",
    title: "Interventions for smokeless tobacco use cessation",
    publisher: "Cochrane Database of Systematic Reviews",
    year: 2025,
    url: "https://eprints.whiterose.ac.uk/id/eprint/225763/",
    kind: "review",
    supports: "For smokeless tobacco, behavioural support and varenicline probably help; nicotine replacement may help.",
  },
  {
    id: "york-slt-trials",
    title: "Interventions for smokeless tobacco use cessation (publication record)",
    publisher: "University of York",
    year: 2025,
    url: "https://pure.york.ac.uk/portal/en/publications/interventions-for-smokeless-tobacco-use-cessation/",
    kind: "review",
    supports: "43 trials included; 33 in North America and 5 in India.",
  },
  {
    id: "courtney-2021",
    title: "Effect of cytisine vs varenicline on smoking cessation: a randomized clinical trial",
    publisher: "JAMA (Courtney et al.)",
    year: 2021,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8261608",
    kind: "trial",
    supports: "25-day cytisine 11.7% vs 12-week varenicline 13.3% verified 6-month abstinence; non-inferiority not shown.",
  },
  {
    id: "who-guideline-2024",
    title: "WHO clinical treatment guideline for tobacco cessation in adults",
    publisher: "World Health Organization",
    year: 2024,
    url: "https://www.who.int/news/item/02-07-2024-who-releases-first-ever-clinical-treatment-guideline-for-tobacco-cessation-in-adults",
    kind: "guideline",
    supports: "Recommends behavioural support, digital interventions and medicines, including for smokeless tobacco; over 60% of 1.25 billion users want to quit and 70% lack access to services.",
  },
  {
    id: "who-eml-cytisine",
    title: "WHO Model List of Essential Medicines: cytisine",
    publisher: "World Health Organization",
    year: 2025,
    url: "https://list.essentialmeds.org/recommendations/1472",
    kind: "guideline",
    supports: "Cytisine is on the WHO Essential Medicines List.",
  },
  {
    id: "gats2-india",
    title: "Global Adult Tobacco Survey 2 India, fact sheet 2016–17",
    publisher: "Ministry of Health and Family Welfare, India",
    year: 2017,
    url: "https://nhm.uk.gov.in/files/GATS_India_2016-17_FactSheet.pdf",
    kind: "government",
    supports: "33.2% of adult smokeless tobacco users had tried to quit in the past year.",
  },
  {
    id: "slt-south-asia",
    title: "Population survey analysis of smokeless tobacco use in India, Bangladesh and Pakistan",
    descriptive: true,
    publisher: "PubMed Central, PMC8062090",
    year: 2021,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8062090",
    kind: "science",
    supports: "About 231 million adult smokeless users across India (199.4M), Bangladesh and Pakistan, 2014–17.",
  },
  {
    id: "tcp-india-advice",
    title: "Cessation outcomes and healthcare provider advice to quit among tobacco users: a cross-sectional analysis of the 2018–2019 TCP India survey",
    publisher: "PMC",
    year: 2025,
    url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12915482/",
    kind: "science",
    supports: "40.5% of smokeless users vs 67.5% of smokers were advised to quit by a health worker; advice roughly doubled the odds of a quit attempt; 6.5% of smokeless users quit successfully in 2016–17.",
  },
  {
    id: "ntcp-cessation",
    title: "National Tobacco Control Programme (programme page)",
    descriptive: true,
    publisher: "Directorate General of Health Services, India",
    year: 2025,
    url: "https://dghs.mohfw.gov.in/national-tobacco-control-programme.php",
    kind: "government",
    supports: "Over 2,000 tobacco cessation centres, including 607 in dental colleges and private hospitals and clinics; national quitline in 16 languages.",
  },
  {
    id: "who-india-quitline",
    title: "When quitting equals winning",
    publisher: "WHO India",
    year: 2026,
    url: "https://www.who.int/india/news-room/feature-stories/detail/when-quitting-equals-winning",
    kind: "report",
    supports: "650,000+ quitline callers helped June 2016–April 2026; 68.63% used smokeless tobacco; reported 34.5% quit success.",
  },
  {
    id: "ntqls-mumbai",
    title: "Factors influencing tobacco quitting: findings from National Tobacco-Quitline Services, Mumbai, India",
    publisher: "ecancermedicalscience",
    year: 2024,
    url: "https://ecancer.org/en/journal/article/1777-factors-influencing-tobacco-quitting-findings-from-national-tobacco-quitline-services-mumbai-india",
    kind: "science",
    supports: "In 2021–22, 28.3% of 448,893 calls to one quitline centre were attended.",
  },
  {
    id: "certain-2024",
    title: "Feasibility randomized controlled trial of face-to-face counseling and mobile phone messages compared to usual care for smokeless tobacco cessation in Indian primary care: Project CERTAIN",
    publisher: "Nicotine & Tobacco Research (feasibility RCT)",
    year: 2024,
    url: "https://discovery.ucl.ac.uk/10191541/1/Final%20CERTAIN%20RCT%20Nicotine%20%26%20Tobacco%20Research%20accpeted%20for%20publication%202024.pdf",
    kind: "trial",
    supports: "In Odisha primary care, counselling plus mobile messages was feasible and verified abstinence was higher than usual care (feasibility trial, not proof of effect).",
  },
  {
    id: "srnt-2020",
    title: "Biochemical verification of tobacco use and abstinence: 2019 update",
    publisher: "Nicotine & Tobacco Research (SRNT)",
    year: 2020,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7882145",
    kind: "guideline",
    supports: "Biochemical verification increases rigor; cotinine (including simple saliva tests) can confirm abstinence; exhaled CO cannot detect smokeless use.",
  },
  {
    id: "achieve-10q-2026",
    title: "Achieve Life Sciences quarterly report (Form 10-Q), period ending 30 September 2026",
    descriptive: true,
    publisher: "US SEC filing",
    year: 2026,
    url: "https://www.sec.gov/Archives/edgar/data/0000949858/000119312526455463/achv-20260930.htm",
    kind: "report",
    supports: "Cytisinicline is not FDA-approved; the June 2026 complete response letter cited manufacturing and labelling, with resubmission planned.",
  },
  {
    id: "jorenby-2006",
    title: "Varenicline vs sustained-release bupropion and placebo for smoking cessation: a randomized controlled trial",
    publisher: "JAMA (Jorenby et al.)",
    year: 2006,
    url: "https://pubmed.ncbi.nlm.nih.gov/16820546/",
    kind: "trial",
    supports: "N=1,025. Continuous abstinence weeks 9–12: varenicline 44.0%, bupropion 29.5%, placebo 17.7%. Weeks 9–52: 21.9%, 16.1%, 8.4%. Nausea 28.1% with varenicline.",
  },
  {
    id: "orca-2-2023",
    title: "Cytisinicline for smoking cessation: a randomized clinical trial (ORCA-2)",
    publisher: "JAMA (Rigotti et al.)",
    year: 2023,
    url: "https://www.pubmed.gov/37432430/",
    kind: "trial",
    supports: "810 US adults who smoked daily; 6 or 12 weeks of cytisinicline vs placebo with behavioural support. About 33% vs 7% abstinent at the end of the 12-week course.",
  },
  {
    id: "orca-3-2025",
    title: "Cytisinicline for smoking cessation: the ORCA Phase 3 replication randomized clinical trial",
    publisher: "JAMA Internal Medicine (Rigotti et al.)",
    year: 2025,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12012700/",
    kind: "trial",
    supports: "N=792. 12-week course: 30.3% vs 9.4% abstinent weeks 9–12 (OR 4.4); 20.5% vs 4.2% weeks 9–24. No serious adverse event judged treatment-related; four deaths in cytisinicline arms, all judged unrelated or unlikely related by the authors.",
  },
  {
    id: "vape-meta-2026",
    title: "Pharmacological interventions for electronic cigarette cessation: a systematic review and meta-analyses",
    publisher: "Journal of Addiction Medicine",
    year: 2026,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13626571/",
    kind: "review",
    supports: "For quitting vaping: varenicline pooled OR 2.52 (95% CI 1.14–5.58; 4 RCTs, 463 people); nicotine replacement OR 1.38 (0.61–3.14; 2 RCTs, 538 people), not significant.",
  },
  {
    id: "tyrvaya-label",
    title: "TYRVAYA (varenicline solution) nasal spray: prescribing information",
    publisher: "US Food and Drug Administration",
    year: 2021,
    url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2022/213978Orig1s000lbl.pdf",
    kind: "guideline",
    supports: "Varenicline is approved as a nasal spray, for dry eye disease, not for quitting. Shows the molecule has been developed for a non-oral route before.",
  },
  {
    id: "pouch-pk-2022",
    title: "A randomised, open-label, cross-over clinical study to evaluate the pharmacokinetic, pharmacodynamic and safety and tolerability profiles of tobacco-free oral nicotine pouches relative to cigarettes",
    publisher: "Psychopharmacology",
    year: 2022,
    url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9217727/",
    kind: "trial",
    supports: "Time to peak nicotine: cigarette 8.6 min vs nicotine pouches 22–26 min.",
  },
  {
    id: "pouch-pk-2021",
    title: "A randomised study to investigate the nicotine pharmacokinetics of oral nicotine pouches and a combustible cigarette",
    publisher: "European Journal of Drug Metabolism and Pharmacokinetics",
    year: 2022,
    url: "https://link.springer.com/article/10.1007/s13318-021-00742-9",
    kind: "trial",
    supports: "Time to peak nicotine was 60–65 min for nicotine pouches vs 7 min for the cigarette.",
  },
  {
    id: "qnovia-2024",
    title: "Cessation therapy validated in study (QN-01 first-in-human results)",
    descriptive: true,
    publisher: "Tobacco Reporter",
    year: 2024,
    url: "https://tobaccoreporter.com/?p=113443",
    kind: "report",
    supports: "An inhaled drug-device combination for smoking cessation (delivering nicotine) has entered human studies, showing that a regulated inhaled cessation route exists.",
  },
  {
    id: "peca-2019",
    title: "Prohibition of Electronic Cigarettes (Production, Manufacture, Import, Export, Transport, Sale, Distribution, Storage and Advertisement) Act, 2019, section 3",
    publisher: "Government of India (via Indian Kanoon)",
    year: 2019,
    url: "https://future.indiankanoon.org/doc/51727498/",
    kind: "government",
    supports: "Defines e-cigarettes as devices that heat a substance to create an aerosol for inhalation, and excludes any product licensed under the Drugs and Cosmetics Act, 1940.",
  },
  {
    id: "ndct-fees",
    title: "Drug approval and clinical trial permission in India: NDCT Rules 2019",
    descriptive: true,
    publisher: "Standphill India (regulatory consultancy summary)",
    year: 2026,
    url: "https://www.standphillindia.in/new-drug-approval-and-clinical-trial-permission-india.php",
    kind: "report",
    supports: "Trial permission fees under the NDCT Rules: INR 3 lakh for Phase 1 and INR 2 lakh for Phases 2–4.",
  },
  {
    id: "fda-nnv",
    title: "FDA updates and press announcements on nitrosamine in varenicline (Chantix)",
    publisher: "US Food and Drug Administration",
    year: 2021,
    url: "https://www.fda.gov/drugs/drug-safety-and-availability/fda-updates-and-press-announcements-nitrosamine-varenicline-chantix",
    kind: "government",
    supports: "Varenicline batches were recalled in 2021 because of a nitrosamine impurity (N-nitroso-varenicline).",
  },
];

export const sourceById = Object.fromEntries(sources.map((s) => [s.id, s])) as Record<string, Source>;
export const sourceNumber = Object.fromEntries(sources.map((s, i) => [s.id, i + 1])) as Record<string, number>;
