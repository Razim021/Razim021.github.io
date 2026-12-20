import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { PageMotion } from "@/components/page-motion";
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
  icons: {
    icon: [
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${instrument.variable} ${plex.variable}`}>
      {/* A real target for "Back to top", so keyboard focus goes up too. */}
      <body id="top">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:left-5 focus:top-2 focus:bg-paper focus:px-2 focus:text-cobalt"
        >
          {site.ui.skip}
        </a>
        <TopBar />
        {children}
        <footer className="wide mt-18 flex items-baseline justify-between border-t border-hairline py-4 font-mono text-small text-secondary sm:mt-20">
          <p>{site.footer.copyright}</p>
          <a href="#top" className="slide-line py-1 text-ink">
            {site.footer.top}
          </a>
        </footer>
        <PageMotion />
      </body>
    </html>
  );
}
