import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "bragkit/styles.css";
import "./globals.css";
import { themeScript } from "../components/theme-switch";

// Archivo does everything but code: normal width for headlines and text, its expanded cut
// (font-stretch 125%) for titles and the accent word in a headline. One variable file.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bragkit — React components that feel like real objects",
  description:
    "Free, open-source React components that look and move like real objects: tickets, receipts, price tags, gauges, door signs and more. For shops, events, apps and portfolios.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${plexMono.variable}`}
      // The theme is set on <html> by the script in <head>, before React loads.
      suppressHydrationWarning
    >
      <head>
        {/* Sets light or dark on <html> before the page paints: the saved choice, or the system's.
            A plain inline script, so it runs at once (next/script would run it after the first paint). */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
