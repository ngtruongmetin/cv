import { Analytics } from "@vercel/analytics/react";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import type React from "react";
import { ErrorBoundary } from "@/components/error-boundary";
import { RESUME_DATA_EN } from "@/data/resume-data";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(RESUME_DATA_EN.personalWebsiteUrl),
  title: {
    default: `${RESUME_DATA_EN.name} - ${RESUME_DATA_EN.about}`,
    template: `%s | ${RESUME_DATA_EN.name}`,
  },
  description: RESUME_DATA_EN.about,
  keywords: [
    "resume",
    "cv",
    "portfolio",
    RESUME_DATA_EN.name,
    "full stack website developer",
    "react",
    "next.js",
    "typescript",
  ],
  authors: [{ name: RESUME_DATA_EN.name }],
  creator: RESUME_DATA_EN.name,
  publisher: RESUME_DATA_EN.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: RESUME_DATA_EN.personalWebsiteUrl,
    siteName: `${RESUME_DATA_EN.name}'s CV`,
    title: `${RESUME_DATA_EN.name} - ${RESUME_DATA_EN.about}`,
    description: RESUME_DATA_EN.about,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: `${RESUME_DATA_EN.name} - ${RESUME_DATA_EN.about}`,
    description: RESUME_DATA_EN.about,
    creator: "@BartoszJarocki",
  },
  alternates: {
    canonical: RESUME_DATA_EN.personalWebsiteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <ErrorBoundary>{children}</ErrorBoundary>
      </body>
      <Analytics />
    </html>
  );
}
