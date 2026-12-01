/**
 * Findings carried over from square's internal research report (December 2026), rewritten for a
 * public audience. Scores are the report's judgements, not measurements. Dosing regimens are
 * omitted here; trial regimens appear only in src/content/trials.ts, as facts about published trials.
 */
export const reportScores: Array<{ option: string; score: number; note: string }> = [
  { option: "Cytisine, immediate-release tablet", score: 8.745, note: "Report's first choice for a first product: strong trials, low cost, simple to make." },
  { option: "Varenicline, generic tablet", score: 8.18, note: "Strongest evidence, but generic, with frequent nausea." },
  { option: "Combination nicotine replacement", score: 7.915, note: "Effective, but keeps nicotine and costs more over a course." },
  { option: "Bupropion, sustained release", score: 7.31, note: "Less effective than varenicline; insomnia common." },
  { option: "Cytisine, extended-release tablet", score: 7.23, note: "Fewer doses a day, but untested." },
  { option: "Nortriptyline", score: 6.21, note: "Second-line, off-label, more side effects." },
  { option: "Cytisine gum or lozenge", score: 6.075, note: "Untested; may keep oral habits going." },
  { option: "Cytisine mouth-dissolving film", score: 5.765, note: "Untested; stability and absorption risks." },
];

export const reportWeights = [
  { k: "Clinical evidence", w: 30 },
  { k: "Safety", w: 25 },
  { k: "Delivery", w: 15 },
  { k: "Affordability", w: 10 },
  { k: "Manufacturing", w: 10 },
  { k: "Regulatory", w: 5 },
  { k: "Differentiation", w: 5 },
];

/** Why the report preferred a swallowed tablet, and what the inhaler must overcome. */
export const inhalerHurdles: Array<{ t: string; d: string; cite?: string[] }> = [
  { t: "No inhaled dose exists", d: "Swallowed doses do not transfer to the lungs. A safe and useful inhaled amount, if there is one, can only come from staged studies." },
  { t: "Lung safety", d: "Repeated inhalation of a new medicine needs dedicated inhalation toxicology before any person uses it." },
  { t: "Stability and impurities", d: "These medicines can form nitrosamine impurities, especially in water-based forms; varenicline tablets were recalled in 2021 over one. Any liquid cartridge needs strict impurity control.", cite: ["fda-nnv"] },
  { t: "The ritual cuts both ways", d: "Keeping the hand-and-breath habit might help people quit, or might keep the habit alive. That has to be measured, not assumed." },
  { t: "Regulation", d: "It would be a medicine-and-device combination, needing approval as a medicine in each country, not consumer product rules." },
];

export const roadmap = [
  { stage: "1 · Advice", what: "Regulatory and inhalation-science advice in India and the UAE. Stop if there is no lawful route." },
  { stage: "2 · Feasibility", what: "Licensed laboratories test whether varenicline can be made into a stable, inhalable form at all. Stop if it cannot." },
  { stage: "3 · Safety studies", what: "Inhalation toxicology and impurity control. Stop on any lung-safety signal." },
  { stage: "4 · First studies in people", what: "Small studies, with ethics committee clearance, of how the body handles inhaled amounts, to find whether any dose is tolerable." },
  { stage: "5 · Trials", what: "Randomised trials against an approved treatment such as varenicline tablets, with quitting confirmed by tests." },
  { stage: "6 · Approval", what: "A full submission to regulators such as CDSCO. Only after approval could anyone use it." },
];
