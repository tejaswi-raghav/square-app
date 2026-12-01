import Link from "next/link";
import { site } from "@/content/site";
import { UpdatesForm } from "../forms/UpdatesForm";
import { Eyes, Wordmark } from "../brand/Wordmark";

/** Chapter VIII. Space, quiet, and the purpose: a product meant to stop being needed. */
export function Beyond() {
  return (
    <section id="updates" className="ch8" data-tone="open" aria-labelledby="ch8-title">
      <div className="wrap">
        <div className="ch8__eyes" aria-hidden="true">
          <Eyes variant="mono" />
        </div>
        <p className="label">VIII · beyond the habit</p>
        <h2 id="ch8-title" className="ch8__title">
          The goal is
          <br />
          to need nothing.
        </h2>
        <p className="lede ch8__lede">
          Most products are built to be used again. वि/V is designed to be used less each week, and then not at all. Beyond the
          habit. Beyond dependence.
        </p>
        <div className="ch8__end">
          <Wordmark size="clamp(3rem, 2rem + 4vw, 5.5rem)" />
          <div className="ch8__form">
            <p>
              वि/V is a research concept. Get short updates when there is real progress: expert advice, feasibility work,
              partners. Nothing to buy.
            </p>
            <UpdatesForm idPrefix="beyond" />
            <p className="label">{site.status}</p>
            <p className="label">
              Want to quit today? Approved medicines and support work now. <Link href="/faq">How to get help</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
