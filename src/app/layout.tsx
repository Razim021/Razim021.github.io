import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { TopBar } from "@/components/top-bar";
import { site } from "@/content/site";
import "./globals.css";

// next/font/google only serves the optical-size axis together with every weight (129 KB). This file is 56 KB.
const newsreader = localFont({
  src: "../fonts/newsreader-latin-400-opsz.woff2",
  weight: "400",
  variable: "--font-newsreader",
  adjustFontFallback: "Times New Roman",
});
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--font-plex" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.seo.title,
  description: site.seo.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${instrument.variable} ${plex.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-2 focus:bg-paper focus:px-2 focus:text-cobalt"
        >
          {site.ui.skip}
        </a>
        <TopBar />
        {children}
      </body>
    </html>
  );
}
