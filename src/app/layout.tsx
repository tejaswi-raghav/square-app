import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/SiteHeader";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Debug3D } from "@/components/ui/Debug3D";
import { SiteFooter } from "@/components/SiteFooter";
import { SourceDrawer } from "@/components/ui/SourceDrawer";
import { site } from "@/content/site";
import { color } from "@/design/tokens";
import "@/styles/globals.css";
import "./shell.css";

// Self-hosted type. Devanagari for वि; a Western-cinema serif for headlines; condensed industrial labels.
const notoSerifDeva = localFont({
  src: "../../node_modules/@fontsource-variable/noto-serif-devanagari/files/noto-serif-devanagari-devanagari-wght-normal.woff2",
  variable: "--font-noto-serif-deva",
  weight: "100 900",
  display: "swap",
});
const bodoni = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-wght-normal.woff2", style: "normal" },
    { path: "../../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-wght-italic.woff2", style: "italic" },
  ],
  variable: "--font-bodoni",
  weight: "400 900",
  display: "swap",
});
const barlow = localFont({
  src: [
    { path: "../../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-500-normal.woff2", weight: "500" },
    { path: "../../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff2", weight: "600" },
    { path: "../../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-barlow-cond",
  display: "swap",
});

const url = process.env.NEXT_PUBLIC_SITE_URL || "https://square-app.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: "वि · V by square.", template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, title: `${site.name}. ${site.tagline}`, description: site.description, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: `${site.name}. ${site.tagline}`, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: color.paper, width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${notoSerifDeva.variable} ${bodoni.variable} ${barlow.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SmoothScroll />
        <Debug3D />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <SourceDrawer />
      </body>
    </html>
  );
}
