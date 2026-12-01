import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://atlasmagzine.com",
  ),

  title: {
    default: "Atlas Magzine",
    template: "%s | Atlas Magzine",
  },

  description:
    "Atlas Magzine delivers technology news, product reviews, buying guides, industry insights and curated deals.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://atlasmagzine.com",
    siteName: "Atlas Magzine",
    title: "Atlas Magzine",
    description:
      "Technology news, reviews, buying guides and curated deals.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Atlas Magzine",
    description:
      "Technology news, reviews, buying guides and curated deals.",
  },

  robots: {
    index: true,
    follow: true,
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
    className={`${geistSans.variable} ${geistMono.variable}`}
  >
    <body className="bg-slate-50 text-slate-900 antialiased">
      <GoogleAnalytics />

      <Header />

      <main className="min-h-screen">
        {children}
      </main>

      <Footer />

    </body>
  </html>
);

}
