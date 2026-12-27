import type { Metadata, Viewport } from "next";
import { Rokkitt, Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { site } from "@/lib/site";
import "./globals.css";

const sofia = Sofia_Sans({ subsets: ["latin"], variable: "--font-sofia" });
const sofiaCondensed = Sofia_Sans_Extra_Condensed({
  subsets: ["latin"],
  variable: "--font-sofia-condensed",
});
const rokkitt = Rokkitt({ subsets: ["latin"], variable: "--font-rokkitt" });

const description =
  "We don’t just make games, we create experiences. GoMobi is a game studio making open worlds for Windows and Mac.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "GoMobi Studio: we create experiences", template: "%s | GoMobi Studio" },
  description,
  openGraph: {
    title: "GoMobi Studio: open-world games",
    description,
    type: "website",
    siteName: site.name,
    images: [{ url: "/brand/og.jpg", width: 1200, height: 630, alt: "GoMobi Studio, with scenes from Savannah Survival and Harbor City" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#024293" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sofia.variable} ${sofiaCondensed.variable} ${rokkitt.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
