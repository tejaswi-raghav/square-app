import { strengthLabel, type Strength } from "@/content/site";

export function Tag({ s, children }: { s: Strength; children?: React.ReactNode }) {
  return (
    <span className="tag" data-s={s}>
      {children ?? strengthLabel[s]}
    </span>
  );
}
