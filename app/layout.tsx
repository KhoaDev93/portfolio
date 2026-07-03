import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/components/providers/language-provider";
import { TargetCursor } from "@/components/effects/target-cursor";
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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: `Portfolio of ${siteConfig.name}, a ${siteConfig.role} building modern, high-performance web experiences.`,
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: `Portfolio of ${siteConfig.name}, a ${siteConfig.role}.`,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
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
          <TargetCursor />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
