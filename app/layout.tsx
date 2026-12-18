import type { Metadata } from "next";
import { DM_Sans, Fraunces, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { siteUrl } from "@/lib/siteUrl";
import CursorCharm from "@/components/CursorCharm";
import Motion from "@/components/Motion";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  // Full variable weight range plus the SOFT and WONK axes: the soft,
  // rounded serifs and the wonky letterforms are switched on in
  // globals.css (.font-display) — that pairing is what gives the
  // headings their warm, editorial feel. Italic is loaded for the hero
  // name: the surname line is set in the true Fraunces italic, not a
  // browser-synthesised oblique.
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
});

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  // Variable file: every weight in use (400 body, 500, 600, 700 for the
  // hero tagline's bold) comes from the one font.
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  // 600 is used by the metric values (font-mono + font-semibold); without
  // the real file the browser faux-bolds them.
  weight: ["400", "500", "600"],
});

const siteTitle = "Ankit Bharadva";
const siteDescription =
  "Portfolio of Ankit Bharadva, Computer Engineering student at Gujarat Technological University, Ahmedabad. Applied machine learning, local LLMs, and computer vision.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: "/" },
  // Google Search Console ownership verification (URL-prefix property).
  verification: { google: "hC5h1gBsli435g-th-BE_WOycBLeV6DB9OdrUaKQkrM" },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: siteTitle,
    locale: "en_IN",
    type: "website",
    // The homepage card is versioned (?v=2) so link-preview caches in
    // Telegram/WhatsApp fetch the new formal card instead of the old
    // dark one. The route itself is still app/opengraph-image.tsx.
    images: [
      {
        url: "/opengraph-image?v=2",
        width: 1200,
        height: 630,
        alt: "Ankit Bharadva — Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    // No creator handle: he has none on record, so none is claimed.
    images: ["/opengraph-image?v=2"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
        <Motion />
        <Analytics />
        <CursorCharm />
      </body>
    </html>
  );
}
