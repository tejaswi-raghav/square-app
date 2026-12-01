"use client";
import { editions } from "@/design/tokens";
import { device, rearPlate } from "@/content/device";
import { useEdition } from "@/lib/edition";
import { Plate } from "./Plate";
import { DeviceStill } from "./DeviceStill";
import { Carton } from "./Carton";

/** The object, plainly: front and rear, what each carries, and the packaging. */
export function ProductObject() {
  const e = useEdition();
  const plate = rearPlate(e.code, e.name);
  return (
    <section className="obj" data-tone="paper" aria-labelledby="obj-title">
      <div className="wrap">
        <h2 id="obj-title" className="pg__h">
          Front and back
        </h2>
        <div className="obj__pair">
          <figure>
            <div className="obj__frame" style={{ ["--hz" as string]: e.env.horizon }}>
              <Plate code={e.code} still />
              <DeviceStill code={e.code} view="front" />
            </div>
            <figcaption>
              <b>Front.</b> वि and a woodcut rider, etched into brushed metal. Nothing else: no logo, no claim, no flavour.
            </figcaption>
          </figure>
          <figure>
            <div className="obj__frame" style={{ ["--hz" as string]: e.env.horizon }}>
              <Plate code={e.code} still />
              <DeviceStill code={e.code} view="rear" />
            </div>
            <figcaption>
              <b>Back.</b> An identification plate: {plate.rows.map(([k]) => k.toLowerCase()).join(", ")}, safety, and space reserved for prescribing information, to be filled only if a
              regulator ever authorises it.
            </figcaption>
          </figure>
        </div>
        <dl className="obj__spec">
          <div>
            <dt>Body</dt>
            <dd>
              {device.size.w} × {device.size.h} × {device.size.d} {device.size.unit}, {device.size.overall} {device.size.unit} tall with the mouthpiece
            </dd>
          </div>
          <div>
            <dt>Construction</dt>
            <dd>Machined frame, front and rear plates, turned collar, smoked mouthpiece, single side control</dd>
          </div>
          <div>
            <dt>Inside</dt>
            <dd>Structural placeholders and three reserved research volumes. No drug, no delivery mechanism, no dose.</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{device.status}</dd>
          </div>
        </dl>
        <h2 className="pg__h obj__gap">Packaging</h2>
        <ul className="packs">
          {editions.map((x) => (
            <li key={x.code} data-active={x.code === e.code}>
              <Carton edition={x} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
