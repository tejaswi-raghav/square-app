import { Cite } from "../ui/Cite";

/** One number, alone on a dark frame. */
export function Toll() {
  return (
    <section className="toll" data-tone="shadow" aria-labelledby="toll-n">
      <p id="toll-n" className="toll__n">
        7,000,000
      </p>
      <p className="toll__t">
        deaths from tobacco every year.
        <Cite ids={["who-tobacco-2025"]} />
      </p>
      <p className="toll__s">
        Even on the best medicine, most people relapse within a year.
        <Cite ids={["jorenby-2006"]} />
      </p>
    </section>
  );
}
