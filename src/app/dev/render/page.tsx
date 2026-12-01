import { notFound } from "next/navigation";
import { RenderTool } from "./RenderTool";

/**
 * Development-only tool used by scripts/assets.mjs to produce the product renders and GLB files
 * from the same geometry as the site. Not available in production builds.
 */
export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  return <RenderTool />;
}
