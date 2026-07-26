import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { LanguageProvider } from "@/components/providers/language-provider";
import { TargetCursor } from "@/components/effects/target-cursor";
import { SkipLink } from "@/components/layout/skip-link";
import { PersonSchema } from "@/components/seo/person-schema";
import { siteConfig } from "@/config/site";
import "./globals.css";

const fontSans = Inter({
  variable: "--font-sans-base",
  subsets: ["latin", "vietnamese"],
});

const fontMono = JetBrains_Mono({
  variable: "--font-mono-base",
  subsets: ["latin", "vietnamese"],
});

const description = `Portfolio of ${siteConfig.name}, a ${siteConfig.role} building modern, high-performance web experiences with Next.js, TypeScript and Tailwind CSS.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s — ${siteConfig.name}`,
  },
  description,
  keywords: [
    siteConfig.name,
    "Front-End Developer",
    "React Developer",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description,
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
      className={`${fontSans.variable} ${fontMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <LanguageProvider>
          <SkipLink />
          <TargetCursor />
          {children}
        </LanguageProvider>
        <PersonSchema />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
