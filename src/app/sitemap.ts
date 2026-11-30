import type { MetadataRoute } from "next";
export const dynamic = "force-static";
const url = process.env.NEXT_PUBLIC_SITE_URL || "https://square-app.vercel.app";
const pages = ["", "/product", "/science", "/the-habit", "/story", "/research", "/faq", "/contact"];
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({ url: `${url}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
