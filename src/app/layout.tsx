import type { Metadata, Viewport } from "next";
import { Outfit, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { assets, siteConfig } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0C172A",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "MD Habibur Rahman",
    "Habib",
    "Habib Gamlish",
    "habib.gamlish",
    "Gamlish",
    "Gamlish founder",
    "Founder",
    "Full-Stack Developer",
    "Next.js developer Bangladesh",
    "TypeScript",
    "EdTech Bangladesh",
    "English learning platform",
    "gamified English learning",
    "IELTS CEFR C1",
    "BYLC BBLT",
    "Sylhet",
    "Metropolitan University",
  ],
  alternates: {
    canonical: "/",
    types: {
      "application/json": [{ url: "/profile.json", title: "Profile JSON" }],
      "text/plain": [{ url: "/llms.txt", title: "LLM profile" }],
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - Founder of Gamlish`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "portfolio",
  classification: "Personal portfolio of founder and full-stack developer",
  other: {
    "profile:first_name": "Habibur",
    "profile:last_name": "Rahman",
    "profile:username": "habib.gamlish",
    "ai-content": "human-authored",
  },
  icons: {
    icon: [{ url: "/icon" }],
    apple: [{ url: "/icon" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${sourceSans.variable}`}>
      <head>
        <link rel="author" href={siteConfig.url} />
        <link rel="me" href={siteConfig.links.linkedin} />
        <link rel="me" href={siteConfig.links.github} />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM-readable profile"
        />
        <link
          rel="alternate"
          type="application/json"
          href="/profile.json"
          title="Machine-readable profile"
        />
        <meta name="geo.region" content="BD-G" />
        <meta name="geo.placename" content="Sylhet" />
        <meta name="format-detection" content="telephone=no" />
        <meta
          name="subject"
          content="Founder portfolio of MD Habibur Rahman, creator of Gamlish"
        />
        <meta name="rating" content="General" />
        <meta name="referrer" content="origin-when-cross-origin" />
        <link rel="image_src" href={assets.profile} />
      </head>
      <body className="min-h-dvh font-sans text-navy antialiased">
        <JsonLd />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
