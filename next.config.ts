import type { NextConfig } from "next";

/**
 * Two build modes:
 * - default: full Next.js app for Vercel, including the /api/contact route handler.
 * - STATIC_EXPORT=1: a static preview with no server; forms show that they are switched off.
 * The route handler is named `route.api.ts`, so it only becomes a route when the
 * `api.ts` extension is enabled (the default build).
 */
const isStatic = process.env.STATIC_EXPORT === "1";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  pageExtensions: isStatic ? ["tsx", "ts"] : ["tsx", "ts", "api.ts"],
  env: { NEXT_PUBLIC_STATIC_PREVIEW: isStatic ? "1" : "0" },
  ...(isStatic
    ? { output: "export" as const, trailingSlash: true, images: { unoptimized: true } }
    : {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
