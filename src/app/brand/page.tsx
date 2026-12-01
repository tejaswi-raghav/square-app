import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ToneDirector } from "@/components/ui/ToneDirector";
import { Vi, ByLine } from "@/components/flagship/Vi";
import { Carton } from "@/components/flagship/Carton";
import { DeviceStill } from "@/components/flagship/DeviceStill";
import { editions, wrapper, color } from "@/design/tokens";

export const metadata: Metadata = {
  title: "Design system",
  description: "The वि, V by square design system: wordmark, typography, colour, the three editions, renders, packaging and 3D assets.",
};

const names: Record<keyof typeof wrapper, string> = {
  claro: "Claro",
  coloradoClaro: "Colorado Claro",
  colorado: "Colorado",
  coloradoMaduro: "Colorado Maduro",
  maduro: "Maduro",
  oscuro: "Oscuro",
};

const assets: Array<[string, string, string]> = [
  ["Three 3D models (GLB, separate meshes, PBR materials)", "made", "/models/vi-CL.glb, vi-CM.glb, vi-OS.glb"],
  ["Front, rear and three-quarter renders, per edition", "made", "/renders, from the same geometry"],
  ["Three packaging concepts", "made", "3D carton + flat fronts"],
  ["Three environments", "made", "procedural terrain, sky, sun and dust"],
  ["Browser favicon from the eyes image", "made", "favicon.ico, icon.png, apple-icon.png, manifest icons"],
  ["Edition environments", "made", "Graded from the supplied landscape: pale sandstone (CL), rust canyon (CM), charcoal monochrome (OS)"],
  ["Front artwork", "made", "Supplied woodcut rider, etched into the front plate with वि; bump, roughness and colour maps"],
  ["Functional internals", "not designed, deliberately", "Reserved research volumes until validated by qualified professionals"],
];

export default function BrandPage() {
  return (
    <>
      <ToneDirector />
      <PageHero n="ds" kicker="design system" lines={["Rustic. Restrained.", "Typographic."]} lede="वि and an etched rider on the object, V by square. beside it. The landscape supplies colour; the eyes belong only in the browser tab." />
      <section className="section" data-tone="paper" aria-labelledby="ds-wm">
        <div className="wrap ds">
          <h2 id="ds-wm" className="ds__k">wordmark</h2>
          <div className="ds__wm">
            <Vi />
            <ByLine />
          </div>
          <p className="ds__note">
            Noto Serif Devanagari, weight 600, set with a hand-built 12° oblique because the face has no italic. The conjunct वि (va + vowel sign i) is always
            set as live text or rendered from the font, never redrawn, so it stays correct. On the device it is cut into the front plate beside the etched rider.
          </p>

          <h2 className="ds__k ds__gap">typography</h2>
          <ul className="ds__type">
            <li>
              <span className="ds__specimen ds__specimen--serif">The goal is to need nothing.</span>
              <span className="label">Bodoni Moda · cinematic headlines</span>
            </li>
            <li>
              <span className="ds__specimen ds__specimen--cond">RESEARCH CONCEPT · CL / 001</span>
              <span className="label">Barlow Condensed · technical labels</span>
            </li>
            <li>
              <span className="ds__specimen ds__specimen--sans">Body copy stays neutral and readable at every size.</span>
              <span className="label">Geist · body</span>
            </li>
          </ul>

          <h2 className="ds__k ds__gap">colour</h2>
          <ul className="ds__sw">
            {(Object.keys(wrapper) as Array<keyof typeof wrapper>).map((k) => (
              <li key={k}>
                <i style={{ background: wrapper[k] }} />
                <b>{names[k]}</b>
                <span className="label">{wrapper[k]}</span>
              </li>
            ))}
            <li>
              <i style={{ background: color.paper }} />
              <b>Warm canvas</b>
              <span className="label">{color.paper}</span>
            </li>
          </ul>
          <p className="ds__note">
            The interface stays warm cream and almost-black brown. The active edition supplies the environmental accents. Red appears only in the favicon and in
            functional warning states.
          </p>

          <h2 className="ds__k ds__gap">three editions</h2>
          <ul className="ds__eds">
            {editions.map((e) => (
              <li key={e.code} style={{ background: e.env.horizon, color: e.ui }}>
                <DeviceStill code={e.code} view="three-quarter" />
                <p className="ds__ecode">{e.code}</p>
                <p>{e.name}</p>
                <div className="ds__chips">
                  {[e.finish, ...e.support].map((h) => (
                    <i key={h} style={{ background: h }} title={h} />
                  ))}
                </div>
                <p className="label" style={{ color: e.uiSoft }}>{e.env.place}</p>
              </li>
            ))}
          </ul>
          <p className="ds__note">
            Editions are colour, material and landscape only. Our research establishes no flavours for this concept, so none are named, and the editions imply no
            difference in effect.
          </p>

          <h2 className="ds__k ds__gap">front and rear</h2>
          <ul className="ds__renders">
            {editions.flatMap((e) =>
              (["front", "rear"] as const).map((v) => (
                <li key={e.code + v}>
                  <DeviceStill code={e.code} view={v} />
                  <span className="label">
                    {e.code} · {v}
                  </span>
                </li>
              )),
            )}
          </ul>

          <h2 className="ds__k ds__gap">packaging</h2>
          <ul className="packs">
            {editions.map((e) => (
              <li key={e.code}>
                <Carton edition={e} />
              </li>
            ))}
          </ul>

          <h2 className="ds__k ds__gap">3D assets</h2>
          <ul className="ds__files">
            {editions.map((e) => (
              <li key={e.code}>
                <a href={`/models/vi-${e.code}.glb`} download>
                  vi-{e.code}.glb
                </a>
                <span className="label">device + packaging · separate named meshes · PBR materials · about 1 MB, meshopt-compressed with WebP textures (load with a meshopt decoder)</span>
              </li>
            ))}
          </ul>

          <h2 className="ds__k ds__gap">asset status</h2>
          <table className="table">
            <thead>
              <tr>
                <th>asset</th>
                <th>status</th>
                <th>note</th>
              </tr>
            </thead>
            <tbody>
              {assets.map(([a, s, n]) => (
                <tr key={a}>
                  <td>{a}</td>
                  <td>{s}</td>
                  <td>{n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
