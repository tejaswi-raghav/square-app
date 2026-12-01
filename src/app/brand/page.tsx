import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ToneDirector } from "@/components/ui/ToneDirector";
import { Eyes, MicroMark, Wordmark } from "@/components/brand/Wordmark";
import { editions } from "@/design/tokens";

export const metadata: Metadata = { title: "Brand", description: "The वि/V by square identity: wordmark, eye emblem, micro mark, editions, character and asset status." };

const assets: Array<{ a: string; s: "done" | "partial" | "missing"; note: string }> = [
  { a: "Primary wordmark", s: "done", note: "Live type: Noto Sans Devanagari + Geist. Needs outlined artwork for print." },
  { a: "Eye emblem", s: "done", note: "Signature (red), mono and solid-red brushstroke, cut from the supplied photograph. Confirm image rights before public use." },
  { a: "Micro mark", s: "done", note: "SVG in dark, light and red; used as favicon." },
  { a: "Six environments", s: "done", note: "Real-time 3D terrain. Photographic landscapes not yet produced." },
  { a: "Six product finishes", s: "done", note: "3D material variants of the concept device." },
  { a: "Packaging concepts", s: "partial", note: "Front-of-box concept per edition. Dielines and full 3D box not yet made." },
  { a: "Lion campaign artwork", s: "missing", note: "Needs an original or licensed photograph or illustration; the mockup crop is too low-resolution." },
  { a: "Vira photography and reference sheet", s: "missing", note: "Needs a cast model with a signed release, or original illustration. Not generated here." },
  { a: "GLB / glTF models", s: "missing", note: "The device is modelled in code. Export once the design is fixed." },
  { a: "Social templates", s: "missing", note: "To design after the photography exists." },
];

const vira = [
  ["Who", "An adult trying to take back control of a habit. Grounded, restless, aware. Not a superhero, a celebrity or an aspirational smoker."],
  ["Look", "Monochrome portraits, natural skin texture, utilitarian clothing, direct eyes, the red brushstroke across them."],
  ["Never", "Holding or using tobacco, vapes or the device in a way that looks like recreation. Never glamorised."],
  ["Lion", "Determination, used only in campaign imagery and posters; never on the device or the interface."],
];

export default function BrandPage() {
  return (
    <>
      <ToneDirector />
      <PageHero n="id" kicker="brand system" lines={["Make the eyes", "the soul of it."]} lede="One wordmark, one emblem, one red, six environments. The red is reserved for the emblem, interruptions and a few brand moments." />
      <section className="section" data-tone="carbon" aria-label="Logo system" style={{ paddingTop: 80 }}>
        <div className="wrap brandsys">
          <figure><div className="brandsys__wm"><Wordmark size="clamp(4rem, 2rem + 8vw, 9rem)" /></div><figcaption className="label">primary wordmark</figcaption></figure>
          <figure><div className="brandsys__eyes"><Eyes /></div><figcaption className="label">emblem · signature red</figcaption></figure>
          <figure><div className="brandsys__eyes"><Eyes variant="mono" /></div><figcaption className="label">emblem · monochrome</figcaption></figure>
          <figure>
            <div className="brandsys__micro">
              {[16, 24, 32, 48, 64, 128].map((s) => <MicroMark key={s} size={s} />)}
              <MicroMark size={64} tone="light" />
              <MicroMark size={64} tone="red" />
            </div>
            <figcaption className="label">micro mark · 16 to 128 px · dark, light, red</figcaption>
          </figure>
        </div>
      </section>
      <section className="section" data-tone="paper" aria-label="Editions">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: 32 }}>Six editions</h2>
          <ul className="edgrid">
            {editions.map((e) => (
              <li key={e.code} style={{ background: e.sky, color: e.ui }}>
                <i style={{ background: e.finish }} />
                <b>{e.code}</b> <span>{e.name}</span>
                <span className="label" style={{ color: e.uiSoft }}>{e.place}</span>
                <span className="label" style={{ color: e.uiSoft }}>{e.finish}</span>
              </li>
            ))}
          </ul>
          <p className="label" style={{ marginTop: 16 }}>Signature red #C60000 is constant across every edition. Editions are colours, not flavours.</p>
        </div>
      </section>
      <section className="section" data-tone="paper" aria-labelledby="vira" style={{ paddingTop: 0 }}>
        <div className="wrap split block">
          <div><h2 id="vira">Vira, the character</h2></div>
          <dl className="specs">{vira.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
        <div className="wrap split block">
          <div><h2>Asset status</h2></div>
          <div style={{ overflowX: "auto" }}>
            <table className="table">
              <thead><tr><th scope="col">Asset</th><th scope="col">Status</th><th scope="col">Note</th></tr></thead>
              <tbody>{assets.map((x) => <tr key={x.a}><td>{x.a}</td><td>{x.s}</td><td>{x.note}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
