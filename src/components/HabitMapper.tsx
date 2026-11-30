"use client";
import { useState } from "react";

const products = ["gutka", "khaini", "paan with tobacco", "gul or mishri", "bidi", "cigarettes"];
const triggers = [
  { id: "meal", label: "after meals", delay: "Get up from the table and brush your teeth or rinse your mouth.", replace: "Fennel seeds (saunf), a mint or a glass of water in place of the after-meal chew." },
  { id: "work", label: "work breaks", delay: "Take the break somewhere that doesn't sell tobacco.", replace: "Walk the long way round the block." },
  { id: "stress", label: "stress", delay: "Breathe slowly for two minutes before deciding anything.", replace: "Call or message someone instead." },
  { id: "friends", label: "friends offering", delay: "Decide your answer before you meet them.", replace: "Tell one friend you're quitting and ask them to stop offering." },
  { id: "drive", label: "driving or travel", delay: "Keep the vehicle tobacco-free from today.", replace: "Something to hold or chew that isn't tobacco." },
  { id: "morning", label: "first thing in the morning", delay: "Change the first ten minutes of your morning routine.", replace: "Tea or water and a short walk before anything else." },
] as const;

export function HabitMapper() {
  const [prod, setProd] = useState<string[]>([]);
  const [trig, setTrig] = useState<string[]>([]);
  const toggle = (list: string[], set: (v: string[]) => void, v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const chosen = triggers.filter((t) => trig.includes(t.id));
  return (
    <div className="habit">
      <div>
        <fieldset>
          <legend>1 · what do you use? (choose any)</legend>
          <div className="chips">
            {products.map((p) => (
              <button key={p} type="button" className="chip" aria-pressed={prod.includes(p)} onClick={() => toggle(prod, setProd, p)}>
                {p}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>2 · when does the urge usually come?</legend>
          <div className="chips">
            {triggers.map((t) => (
              <button key={t.id} type="button" className="chip" aria-pressed={trig.includes(t.id)} onClick={() => toggle(trig, setTrig, t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </fieldset>
        <p className="label">Nothing you choose here leaves your browser or is saved.</p>
      </div>
      <div className="habit__out" aria-live="polite">
        <h2 className="h2">{chosen.length ? "Your loop, mapped." : "Map your loop."}</h2>
        {chosen.length === 0 ? (
          <p className="soft measure">Choose what you use and when the urge comes. You&rsquo;ll see where the loop starts and a few general ways people break it.</p>
        ) : (
          <>
            <p className="measure">
              {prod.length ? <>With {prod.join(", ")}, </> : null}your loop most often starts {chosen.map((c) => c.label).join(", ")}. That is where to plan, before the craving arrives.
            </p>
            <ul className="habit__plan">
              {chosen.map((c) => (
                <li key={c.id}>
                  <span className="label">{c.label}</span>
                  <span>
                    <b>Delay:</b> {c.delay}
                    <br />
                    <b>Replace:</b> {c.replace}
                  </span>
                </li>
              ))}
            </ul>
            <p className="label">
              General ideas, not medical advice. Support and some medicines raise the chance of quitting. In India the free National Tobacco Quitline is 1800-11-2356.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
