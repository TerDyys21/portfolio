import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/ui/Motion";
import { portfolio } from "@/content/portfolio";
import { siteDescription, siteTitle, siteUrl } from "@/lib/site";
import "./globals.css";

const displayFont = Red_Hat_Display({ subsets: ["latin"], variable: "--font-red-hat-display" });
const textFont = Red_Hat_Text({ subsets: ["latin"], variable: "--font-red-hat-text" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: portfolio.resume.name }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title: siteTitle, description: siteDescription },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription },
  // Proves ownership to Google Search Console. Removing it ends the verification.
  verification: { google: "kgXtJ3x0btnD0YOo5WplmdiPK-ET-Sxzus3TsP4O7ZY" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

/** The site is black by default. This runs before the first paint to restore a saved light theme. */
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${displayFont.variable} ${textFont.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
