"use client";
import { useState } from "react";

/**
 * Companion app concept, rendered as interactive phone screens. Principles (also tested):
 * no doses, no streaks for using the device, no rewards for consumption. Success is needing it less.
 */
type Screen = "goals" | "journal" | "triggers" | "progress" | "reminders" | "setbacks" | "learn" | "safety";
const tabs: Array<{ id: Screen; label: string }> = [
  { id: "goals", label: "goals" },
  { id: "journal", label: "craving journal" },
  { id: "triggers", label: "triggers" },
  { id: "progress", label: "progress" },
  { id: "reminders", label: "reminders" },
  { id: "setbacks", label: "setbacks" },
  { id: "learn", label: "learn" },
  { id: "safety", label: "safety" },
];

const days = [6, 5, 5, 4, 4, 3, 4, 3, 2, 2, 2, 1, 1, 1];

function Body({ s }: { s: Screen }) {
  switch (s) {
    case "goals":
      return (
        <>
          <p className="ph__k">your goal</p>
          <p className="ph__big">Tobacco-free, and then device-free.</p>
          <ol className="ph__list">
            <li><b>Quit date</b><span>set with your clinician</span></li>
            <li><b>Why I&rsquo;m quitting</b><span>&ldquo;My daughter&rsquo;s asthma.&rdquo;</span></li>
            <li><b>Support person</b><span>Arjun · brother</span></li>
          </ol>
        </>
      );
    case "journal":
      return (
        <>
          <p className="ph__k">log a craving</p>
          <p className="ph__big">How strong is it?</p>
          <div className="ph__scale" aria-hidden="true">{[1, 2, 3, 4, 5].map((n) => <i key={n} data-on={n <= 3} />)}</div>
          <ul className="ph__chips" aria-hidden="true"><li>after chai</li><li>at work</li><li>stressed</li></ul>
          <p className="ph__note">Try: wait ten minutes, drink water, walk. The urge rises and falls.</p>
        </>
      );
    case "triggers":
      return (
        <>
          <p className="ph__k">your patterns, last 14 days</p>
          <ol className="ph__bars">
            {[["after meals", 9], ["work breaks", 7], ["stress", 5], ["friends", 3]].map(([t, n]) => (
              <li key={t as string}><span>{t}</span><i style={{ width: `${(n as number) * 10}%` }} /><b>{n}</b></li>
            ))}
          </ol>
          <p className="ph__note">Plan for the top one first.</p>
        </>
      );
    case "progress":
      return (
        <>
          <p className="ph__k">progress</p>
          <p className="ph__big">Day 14 without tobacco.</p>
          <p className="ph__k">cravings logged per day</p>
          <div className="ph__chart" role="img" aria-label="Cravings per day falling from 6 to 1 over 14 days">
            {days.map((d, i) => <i key={i} style={{ height: `${d * 15}%` }} />)}
          </div>
          <p className="ph__note">The measure that matters here is how much less you need, never how often you used it.</p>
        </>
      );
    case "reminders":
      return (
        <>
          <p className="ph__k">reminders</p>
          <p className="ph__big">As set by your clinician.</p>
          <ol className="ph__list">
            <li><b>Treatment plan</b><span>entered by your clinician; the app never suggests a dose</span></li>
            <li><b>Check-in</b><span>review visit with your clinician</span></li>
            <li><b>Coaching call</b><span>quitline or programme counsellor</span></li>
          </ol>
        </>
      );
    case "setbacks":
      return (
        <>
          <p className="ph__k">had a slip?</p>
          <p className="ph__big">A slip is information, not failure.</p>
          <ol className="ph__list">
            <li><b>What triggered it?</b><span>log it in one tap</span></li>
            <li><b>Talk to someone</b><span>India&rsquo;s free quitline: 1800-11-2356</span></li>
            <li><b>Restart today</b><span>no reset of your progress</span></li>
          </ol>
        </>
      );
    case "learn":
      return (
        <>
          <p className="ph__k">learn</p>
          <ol className="ph__list">
            <li><b>Why cravings come back</b><span>4 min</span></li>
            <li><b>How quit medicines work</b><span>5 min · with sources</span></li>
            <li><b>Planning for the first week</b><span>3 min</span></li>
          </ol>
        </>
      );
    case "safety":
      return (
        <>
          <p className="ph__k">research and safety</p>
          <p className="ph__big">वि is a research concept.</p>
          <p className="ph__note">No formulation or dose exists. Never put any medicine into a vape. If you feel unwell on any quit medicine, contact your doctor.</p>
        </>
      );
  }
}

export function Companion() {
  const [s, setS] = useState<Screen>("progress");
  return (
    <div className="comp">
      <div className="comp__tabs" role="tablist" aria-label="Companion screens">
        {tabs.map((t) => (
          <button key={t.id} role="tab" type="button" aria-selected={s === t.id} className="chip" onClick={() => setS(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="phone" role="tabpanel" aria-label={`${tabs.find((t) => t.id === s)!.label} screen, concept`}>
        <div className="phone__bar">
          <span lang="hi" className="vi">
            <span className="vi__glyph">वि</span>
          </span>
          <span className="phone__concept">concept</span>
        </div>
        <div className="phone__body" key={s}>
          <Body s={s} />
        </div>
      </div>
    </div>
  );
}
