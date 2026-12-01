export function Mark({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <span className="mark">
      <b>{n}</b> {children}
    </span>
  );
}
