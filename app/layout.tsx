import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { IconSprite } from "../components/IconSprite";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const paperMono = localFont({
  src: "../fonts/paper-mono/PaperMono-wght.woff2",
  variable: "--font-paper-mono",
  display: "swap",
  weight: "100 800",
  fallback: ["SFMono-Regular", "Menlo", "ui-monospace", "monospace"],
});

const description =
  "Paper.tips — an unofficial field guide to Paper: shortcuts, tips, and gotchas from the build log and docs, arranged like a Paper canvas.";

export const metadata: Metadata = {
  metadataBase: new URL("https://paper.tips"),
  title: {
    default: "Paper.tips",
    template: "%s · Paper.tips",
  },
  description,
  openGraph: {
    title: "Paper.tips",
    description,
    url: "/",
    siteName: "Paper.tips",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paper.tips",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${paperMono.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <IconSprite />
        {children}
      </body>
    </html>
  );
}
