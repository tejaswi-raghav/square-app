import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section" data-tone="paper" style={{ minHeight: "80vh", display: "grid", alignItems: "center" }}>
      <div className="wrap">
        <p className="mark"><b>404</b> not found</p>
        <h1 style={{ margin: "24px 0" }}>Nothing in this square.</h1>
        <Link className="btn" href="/">Back to the start</Link>
      </div>
    </section>
  );
}
