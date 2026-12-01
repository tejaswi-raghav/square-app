import type { MetadataRoute } from "next";
export const dynamic = "force-static";
const url = process.env.NEXT_PUBLIC_SITE_URL || "https://square-app.vercel.app";
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${url}/sitemap.xml` };
}
