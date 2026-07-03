"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/components/providers/language-provider";
import type { Locale } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";

const LOCALES: readonly Locale[] = ["en", "vi"];

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-edge bg-background/70 backdrop-blur-md"
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#top"
          data-cursor-target
          aria-label={siteConfig.name}
          className="flex size-9 items-center justify-center rounded-lg border border-accent/40 font-mono text-sm font-bold text-accent shadow-[0_0_16px_-4px_var(--accent)]"
        >
          {siteConfig.initials}
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor-target
              className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}

          <div
            role="group"
            aria-label="Language"
            className="ml-2 flex items-center rounded-full border border-edge bg-surface p-0.5"
          >
            {LOCALES.map((code) => (
              <button
                key={code}
                type="button"
                data-cursor-target
                onClick={() => setLocale(code)}
                aria-pressed={locale === code}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-semibold uppercase transition-colors",
                  locale === code
                    ? "bg-accent text-background"
                    : "text-muted hover:text-foreground",
                )}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </motion.header>
  );
}
