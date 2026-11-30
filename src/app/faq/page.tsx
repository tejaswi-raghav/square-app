import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ToneDirector } from "@/components/ui/ToneDirector";
import { faq } from "@/content/site";

export const metadata: Metadata = { title: "FAQ", description: "Product status, safety and access: straight answers about square." };

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <ToneDirector />
      <PageHero n="faq" kicker="questions" lines={["Straight", "answers."]} lede="About what square is, what it is not, and what to do if you want to quit today." />
      <section className="section faq" data-tone="paper" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </section>
    </>
  );
}
