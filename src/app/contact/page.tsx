import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ToneDirector } from "@/components/ui/ToneDirector";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = { title: "Contact", description: "Partnerships, research collaborations, pilot sites and general enquiries." };

const asks = [
  { t: "Dental colleges and clinics", d: "Help us test a 60-second referral in real visits." },
  { t: "Researchers", d: "Especially teams already running smokeless tobacco cessation studies in South Asia." },
  { t: "Funders and programmes", d: "Quitlines, mobile cessation and state tobacco control." },
];

export default function ContactPage() {
  return (
    <>
      <ToneDirector />
      <PageHero n="hi" kicker="contact" lines={["Build it", "with us."]} lede="We are looking for partners to test square properly. This form is not monitored for medical questions." />
      <section className="section" data-tone="paper" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div>
            <ul className="plain">
              {asks.map((a) => (
                <li key={a.t}>
                  <b>{a.t}.</b> {a.d}
                </li>
              ))}
            </ul>
            <p className="label" style={{ marginTop: 32 }}>Want to quit now? In India call the free National Tobacco Quitline, 1800-11-2356.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
