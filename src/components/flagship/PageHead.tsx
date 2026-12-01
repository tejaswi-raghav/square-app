import type { EditionCode } from "@/design/tokens";
import { editionByCode } from "@/design/tokens";
import { Plate } from "./Plate";

/** Page opening for the secondary pages: one headline, one sentence, set over a graded landscape plate. */
export function PageHead({ title, lede, plate = "CL", children }: { title: React.ReactNode; lede: string; plate?: EditionCode; children?: React.ReactNode }) {
  const e = editionByCode(plate);
  const dark = plate !== "CL";
  return (
    <header className={`pagehead ${dark ? "pagehead--dark" : ""}`} data-tone={dark ? "shadow" : "dust"} style={{ ["--hz" as string]: e.env.horizon }}>
      <Plate code={plate} still />
      <div className="wrap pagehead__copy">
        <h1>{title}</h1>
        <p>{lede}</p>
        {children}
      </div>
    </header>
  );
}
