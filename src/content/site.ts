/**
 * Public-facing content. Single source of truth for product status and claims.
 * Rules (enforced in tests/content.test.ts):
 *  - Nothing here says square cures addiction, is approved, or is proven.
 *  - Every statistic carries a source id from src/content/sources.ts.
 *  - No formulation details: no strengths, quantities, excipients or dosing.
 */

export const site = {
  name: "square",
  tagline: "Break the habit.",
  description:
    "square is designing a quit kit that starts at the dentist's chair and connects people who use smokeless tobacco to support that already works. In research and design. Not for sale.",
  status: "Research and design stage. No product is approved, manufactured or for sale.",
} as const;

export const nav = [
  { href: "/product", label: "product" },
  { href: "/science", label: "science" },
  { href: "/the-habit", label: "the habit" },
  { href: "/research", label: "research" },
  { href: "/story", label: "our story" },
] as const;

export const footerNav = [
  ...nav,
  { href: "/faq", label: "faq" },
  { href: "/contact", label: "contact" },
] as const;

/** Evidence strength labels used everywhere on the site. */
export type Strength = "established" | "emerging" | "hypothesis" | "concept";
export const strengthLabel: Record<Strength, string> = {
  established: "Established evidence",
  emerging: "Early evidence",
  hypothesis: "square hypothesis, untested",
  concept: "Design concept",
};

/** The loop, drawn on a square: four corners, two edges each. */
export const loop = [
  { id: "trigger", label: "Trigger", text: "A cue: after a meal, a break at work, stress, a friend offering." },
  { id: "craving", label: "Craving", text: "The brain predicts nicotine and the urge rises." },
  { id: "use", label: "Use", text: "Gutka, khaini, a cigarette, a vape. Nicotine reaches the brain quickly." },
  { id: "relief", label: "Relief", text: "Withdrawal eases and mood lifts, briefly.", cite: ["benowitz-2010"] },
  { id: "reinforce", label: "Reinforcement", text: "Relief teaches the brain that the cue predicts the reward.", cite: ["prochaska-benowitz-2016"] },
  { id: "again", label: "Craving returns", text: "As nicotine falls, withdrawal and the next cue start the loop again." },
] as const;

/** Where square intends to step into the loop. Each item says how strong the support is. */
export const interventions = [
  {
    at: "trigger",
    title: "A plan made in the chair",
    text: "A dentist spots tobacco damage and starts a plan on the spot. Advice from a health worker roughly doubles the odds of a quit attempt, yet only 40.5% of smokeless users get it.",
    strength: "established" as Strength,
    cite: ["tcp-india-advice"],
  },
  {
    at: "craving",
    title: "Support at the moment of craving",
    text: "Counselling and phone or message support probably help people quit smokeless tobacco. square would hand people to services that already exist, then keep in touch.",
    strength: "emerging" as Strength,
    cite: ["cochrane-slt-2025", "certain-2024"],
  },
  {
    at: "relief",
    title: "Medicine, when a clinician advises it",
    text: "Varenicline and nicotine replacement have evidence for smokeless users. square's own medicine candidate is a research hypothesis only.",
    strength: "hypothesis" as Strength,
    cite: ["cochrane-slt-2025"],
  },
  {
    at: "reinforce",
    title: "A result you can trust",
    text: "Research confirms quitting with a biological check, such as a simple saliva cotinine test. square would bring a clinic-run check into the routine follow-up visit.",
    strength: "concept" as Strength,
    cite: ["srnt-2020"],
  },
] as const;

/** The physical kit. A labelled industrial design concept: not manufactured. */
export const kit = {
  name: "square kit",
  code: "SQ-01",
  status: "Industrial design concept. Not manufactured, not tested, not for sale.",
  outer: { w: 96, d: 96, h: 24, unit: "mm", note: "Concept dimensions, chosen to fit a coat pocket and a dental-clinic drawer." },
  materials: [
    "Uncoated recycled board, matte, unbleached tone",
    "Moulded fibre insert from paper pulp",
    "Single ink colour; no foil, no gloss",
  ],
  components: [
    {
      id: "sleeve",
      n: 1,
      name: "Sleeve",
      role: "Holds the kit shut. The square window shows the day grid, so the progress is visible without opening it.",
      material: "Recycled board, Claro",
    },
    {
      id: "lid",
      n: 2,
      name: "Lid",
      role: "Carries the lowercase wordmark and the 5 × 5 grid. No warnings borrowed from cigarette packs; no imagery of tobacco.",
      material: "Board, Oscuro",
    },
    {
      id: "check",
      n: 3,
      name: "Clinic check card",
      role: "Brought back to the follow-up visit. The clinic records a checked result, such as a saliva cotinine test run by staff.",
      material: "Card, Claro",
    },
    {
      id: "coach",
      n: 4,
      name: "Coach card",
      role: "Scanned at the chair to start support on WhatsApp or a phone callback, routed to existing services where they exist.",
      material: "Card, Colorado Claro",
    },
    {
      id: "journal",
      n: 5,
      name: "Trigger journal",
      role: "Twenty-five short pages to notice cues, cravings and what helped. Written for people who use gutka, khaini, paan or gul.",
      material: "Uncoated paper, Claro",
    },
    {
      id: "grid",
      n: 6,
      name: "Day grid",
      role: "Twenty-five squares to press through, one per day of the first phase. It holds no medicine.",
      material: "Moulded fibre, Colorado Claro",
    },
    {
      id: "tray",
      n: 7,
      name: "Base tray",
      role: "The structure. Holds everything flat and square.",
      material: "Board, Maduro",
    },
  ],
} as const;
export type KitPartId = (typeof kit.components)[number]["id"];

/** The pipeline: what square is, honestly, at each stage. */
export const pipeline = [
  {
    code: "SQ-01",
    name: "square kit and referral programme",
    what: "Dentist-to-support referral, follow-up and checked results for people who use smokeless tobacco.",
    stage: "Validation: user and dentist interviews, partner conversations",
    strength: "concept" as Strength,
  },
  {
    code: "SQ-02",
    name: "Medicine candidate",
    what: "A course based on an existing nicotinic receptor partial agonist (cytisine is under evaluation). No square formulation exists.",
    stage: "Desk research only. Parked until a partner or funder and a lawful route exist.",
    strength: "hypothesis" as Strength,
  },
] as const;

export const milestones = [
  { date: "Nov 2026", title: "Evidence review", text: "Compared existing medicines and delivery formats. No clear winner; varenicline, cytisine and combination nicotine replacement scored within two points.", done: true },
  { date: "Nov 2026", title: "Business case for a medicine", text: "A costed India and UAE plan for a medicine course did not repay development in the base case, so it was parked.", done: true },
  { date: "Nov 2026", title: "Focus on smokeless tobacco", text: "The largest group with the thinnest local evidence. Existing free services were mapped; the gap is reach and follow-through.", done: true },
  { date: "Next", title: "Validation", text: "30 user and 10 dentist interviews; two academic partners; written interest from a pilot site and a funder.", done: false },
  { date: "Later", title: "Pilot, with ethics approval", text: "Only with ethics approval, consent and checked quit results. Not started.", done: false },
] as const;

export const openQuestions = [
  "Will dentists make a 60-second referral part of every visit?",
  "Will people who use smokeless tobacco engage on WhatsApp or by phone, and for how long?",
  "Can a clinic-run saliva test fit into a routine follow-up visit, and at what cost?",
  "Who pays: state programmes, insurers, employers or funders?",
  "Does any medicine, including cytisine, help people who use smokeless tobacco? This has not been established.",
];

export const safety = [
  "square provides no medicine, and nothing on this site is a medical instruction.",
  "Quitting medicines need a clinician's advice. Some are not suitable in pregnancy or with certain heart, kidney or mental-health conditions.",
  "If you want to quit now, India's free National Tobacco Quitline is 1800-11-2356.",
];

export const faq = [
  { q: "Can I buy square?", a: "No. square is at research and design stage. Nothing is manufactured, approved or for sale. You can sign up for research updates." },
  { q: "Is square a medicine?", a: "Not today. The kit we are designing contains no medicine. We are also studying whether a medicine course could help people who use smokeless tobacco. That is a research question, not a product." },
  { q: "Does square cure nicotine addiction?", a: "No. Nothing cures addiction. Support and some medicines raise the chances of quitting; many people need more than one attempt." },
  { q: "Is it approved by a regulator?", a: "No. There is nothing to approve yet. If square ever includes a medicine, it would need approval from regulators such as CDSCO in India before anyone could use it." },
  { q: "Who is it for?", a: "Adults who use smokeless tobacco, such as gutka, khaini, paan with tobacco or gul, starting in India. Many also smoke, and the support covers both." },
  { q: "Why start at the dentist?", a: "Dentists see tobacco damage first and many dental colleges already run cessation centres. Advice from a health worker roughly doubles the odds of trying to quit." },
  { q: "What will you do with my email?", a: "Send occasional research updates, nothing else. We do not ask for health information through this site, and you can unsubscribe at any time." },
  { q: "I want to quit now. What should I do?", a: "You don't need to wait for square. In India, call the free National Tobacco Quitline on 1800-11-2356, or talk to a dentist or doctor about support and medicines." },
];
