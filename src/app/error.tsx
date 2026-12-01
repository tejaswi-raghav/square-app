"use client";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="section" data-tone="paper" style={{ minHeight: "80vh", display: "grid", alignItems: "center" }}>
      <div className="wrap">
        <p className="mark"><b>err</b> something broke</p>
        <h1 style={{ margin: "24px 0" }}>This page failed to load.</h1>
        <button className="btn" onClick={reset}>Try again</button>
      </div>
    </section>
  );
}
