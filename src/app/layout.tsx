import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/content/site";
import { color } from "@/design/tokens";
import "@/styles/globals.css";

// Devanagari for the वि/V wordmark. Self-hosted, variable weight.
const notoDeva = localFont({
  src: "../../node_modules/@fontsource-variable/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-wght-normal.woff2",
  variable: "--font-noto-deva",
  weight: "100 900",
  display: "swap",
});

const url = process.env.NEXT_PUBLIC_SITE_URL || "https://square-app.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: `${site.name}. ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, title: `${site.name}. ${site.tagline}`, description: site.description, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: `${site.name}. ${site.tagline}`, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: color.paper, width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${notoDeva.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
