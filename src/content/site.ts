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
    "square is designing a square, smoke-free inhaler that would deliver varenicline, a quit medicine, instead of nicotine, with coaching. A research-stage concept: not tested, not approved, not for sale.",
  status: "Research and design stage. No product is approved, manufactured or for sale.",
} as const;

export const nav = [
  { href: "/product", label: "product" },
  { href: "/science", label: "science" },
  { href: "/the-habit", label: "the habit" },
  { href: "/companion", label: "app" },
  { href: "/research", label: "research" },
] as const;

export const footerNav = [
  ...nav,
  { href: "/story", label: "our story" },
  { href: "/brand", label: "brand" },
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
    title: "A prescription made in the chair",
    text: "A dentist or doctor spots tobacco damage and starts a plan on the spot. Advice from a health worker roughly doubles the odds of a quit attempt, yet only 40.5% of smokeless users get it.",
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
    title: "Varenicline instead of nicotine",
    text: "The same hand-to-mouth moment, but the medicine is varenicline, which eases withdrawal and blunts nicotine's reward. Varenicline works as a tablet; delivering it by inhalation is square's untested idea.",
    strength: "hypothesis" as Strength,
    cite: ["cochrane-partial-agonists", "cochrane-slt-2025"],
  },
  {
    at: "reinforce",
    title: "A result you can trust",
    text: "Research confirms quitting with a biological check, such as a simple saliva cotinine test. square would bring a clinic-run check into the routine follow-up visit.",
    strength: "concept" as Strength,
    cite: ["srnt-2020"],
  },
] as const;

/**
 * The physical product: a square, hand-held inhaler designed to deliver varenicline instead of nicotine.
 * A labelled industrial design concept. Not manufactured, not tested, and it holds no medicine.
 * No dose is given anywhere: an inhaled dose of varenicline has not been established.
 */
export const kit = {
  name: "वि/V",
  code: "SQ-01",
  status: "Industrial design concept. The cartridge is empty: no inhaled dose of varenicline has been established. Not tested, not approved, not for sale.",
  outer: { w: 42, d: 14, h: 52, unit: "mm", note: "Concept dimensions: a 42 mm square body with the mouthpiece on top. Small enough to hold, not to hide." },
  materials: [
    "Matte, bead-blasted body in Claro; no gloss, no chrome",
    "Soft-touch mouthpiece in Colorado Maduro, detachable for cleaning",
    "Sealed cartridge, child-resistant, single course",
  ],
  components: [
    {
      id: "front",
      n: 1,
      name: "Front shell",
      role: "Carries the 5 × 5 grid of small squares: one lights each day of the course, so progress is visible and the course has an end.",
      material: "Bead-blasted shell, Claro",
    },
    {
      id: "mouthpiece",
      n: 2,
      name: "Mouthpiece",
      role: "Keeps the hand-to-mouth ritual that many people say is the hardest part to give up. Detaches for cleaning.",
      material: "Soft-touch polymer, Colorado Maduro",
    },
    {
      id: "cartridge",
      n: 3,
      name: "Cartridge",
      role: "Sealed and child-resistant. In this concept it is empty: what it would hold, and how much, can only be set by laboratory work, trials and a regulator.",
      material: "Clear sealed reservoir, Colorado Claro label",
    },
    {
      id: "engine",
      n: 4,
      name: "Mist engine",
      role: "A vibrating mesh that makes a fine mist without heating anything, as medical nebulisers do. No coil, no smoke, no clouds.",
      material: "Mesh module, concept",
    },
    {
      id: "controller",
      n: 5,
      name: "Dose controller",
      role: "Would release only what a prescriber sets, lock between uses, and taper over the course. Logs use for the clinician, not for advertising.",
      material: "Circuit board, concept",
    },
    {
      id: "battery",
      n: 6,
      name: "Battery",
      role: "Rechargeable, sized for a course, not for all-day use.",
      material: "Cell and housing, concept",
    },
    {
      id: "back",
      n: 7,
      name: "Back shell",
      role: "Prescription label and the course end date. No flavours, no tricks, no reason to keep it once the course is done.",
      material: "Bead-blasted shell, Maduro",
    },
  ],
} as const;
export type KitPartId = (typeof kit.components)[number]["id"];

/** The pipeline: what square is, honestly, at each stage. */
export const pipeline = [
  {
    code: "SQ-01",
    name: "वि/V inhaler concept",
    what: "A square, prescription-only inhaler designed to deliver varenicline as a mist, with a dose controller and coaching. No formulation, dose or prototype exists.",
    stage: "Concept. Needs feasibility and lung-safety studies before any human use.",
    strength: "hypothesis" as Strength,
  },
  {
    code: "SQ-02",
    name: "Swallowed tablet course",
    what: "The evidence-backed route: an existing partial agonist taken as a tablet, with coaching. Our research report ranked a cytisine tablet first for a first product.",
    stage: "Desk research. square has no tablet product.",
    strength: "established" as Strength,
  },
  {
    code: "SQ-00",
    name: "Coaching and referral programme",
    what: "Dentist-to-support referral, follow-up and checked results. Useful on its own, and the support layer for the inhaler.",
    stage: "Validation: user and dentist interviews, partner conversations",
    strength: "concept" as Strength,
  },
] as const;

export const milestones = [
  { date: "Nov 2026", title: "Evidence review", text: "Compared existing medicines and delivery formats. No clear winner; varenicline, cytisine and combination nicotine replacement scored within two points.", done: true },
  { date: "Nov 2026", title: "Business case for a medicine", text: "A costed India and UAE plan for a medicine course did not repay development in the base case, so it was parked.", done: true },
  { date: "Nov 2026", title: "Focus on smokeless tobacco", text: "The largest group with the thinnest local evidence. Existing free services were mapped; the gap is reach and follow-through.", done: true },
  { date: "Dec 2026", title: "Inhaler concept", text: "Industrial design for वि/V, a square inhaler that would carry varenicline instead of nicotine. No formulation or prototype.", done: true },
  { date: "Next", title: "Validation", text: "30 user and 10 dentist interviews; two academic partners; written interest from a pilot site and a funder.", done: false },
  { date: "Later", title: "Pilot, with ethics approval", text: "Only with ethics approval, consent and checked quit results. Not started.", done: false },
] as const;

export const openQuestions = [
  "Will dentists make a 60-second referral part of every visit?",
  "Will people who use smokeless tobacco engage on WhatsApp or by phone, and for how long?",
  "Can a clinic-run saliva test fit into a routine follow-up visit, and at what cost?",
  "Who pays: state programmes, insurers, employers or funders?",
  "Can varenicline be delivered safely to the lungs or mouth as a mist, and at what dose? This has never been tested for quitting.",
  "Does keeping the hand-to-mouth ritual help people quit, or keep the habit alive?",
  "Would regulators treat वि/V as a medicine, given vape-style devices are banned in India?",
];

export const safety = [
  "square provides no medicine, and nothing on this site is a medical instruction.",
  "There is no established inhaled dose of varenicline. Never put varenicline or any tablet into a vape or nebuliser.",
  "Quitting medicines need a clinician's advice. Some are not suitable in pregnancy or with certain heart, kidney or mental-health conditions.",
  "If you want to quit now, India's free National Tobacco Quitline is 1800-11-2356.",
];

export const faq = [
  { q: "Can I buy square?", a: "No. square is a design concept at research stage. Nothing is manufactured, approved or for sale. You can sign up for research updates." },
  { q: "Is square a vape?", a: "It is designed to feel like one in the hand, because the ritual matters, but it is meant to be a prescription medicine device. It would contain no nicotine, no tobacco and no flavours, and it is designed to make a mist without heating anything." },
  { q: "What dose of varenicline does it use?", a: "None yet. No inhaled dose of varenicline has been established for quitting. Finding out whether any dose is both safe and useful would take laboratory work, lung-safety studies and clinical trials. Until then the cartridge is empty." },
  { q: "Is it safe?", a: "Unknown. Varenicline tablets have been studied in tens of thousands of people, but breathing it in has not been studied for quitting. Please never put varenicline, or any medicine, into a vape or nebuliser yourself." },
  { q: "Why varenicline?", a: "It is the quit medicine with the strongest evidence in smokers: in reviews it more than doubles quit rates against placebo. It also has evidence for people who use smokeless tobacco. It works on the same receptor as nicotine, easing withdrawal while making nicotine less rewarding." },
  { q: "Is it legal in India?", a: "India bans devices that heat any substance, with or without nicotine, to make an aerosol, unless the product is a medicine licensed under the Drugs and Cosmetics Act. square could only ever exist as a licensed, prescription medicine, and the design avoids heating." },
  { q: "Does square cure nicotine addiction?", a: "No. Nothing cures addiction. Support and some medicines raise the chances of quitting; many people need more than one attempt." },
  { q: "Who is it for?", a: "Adults who smoke or use smokeless tobacco and want to quit, with a prescription, starting in India and the UAE. Not for anyone under 18, and not for people who don't use tobacco." },
  { q: "What will you do with my email?", a: "Send occasional research updates, nothing else. We do not ask for health information through this site, and you can unsubscribe at any time." },
  { q: "I want to quit now. What should I do?", a: "You don't need to wait for square. In India, call the free National Tobacco Quitline on 1800-11-2356, or ask a doctor or dentist about support and approved medicines, including varenicline tablets." },
];
