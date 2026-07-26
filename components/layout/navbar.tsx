"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/components/providers/language-provider";
import type { Locale } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";

const LOCALES: readonly Locale[] = ["en", "vi"];

interface NavbarProps {
  /** Resolved by the server via `resolveAvatar()`; see lib/avatar.ts. */
  avatarSrc?: string;
}

export function Navbar({ avatarSrc = "/avatar.svg" }: NavbarProps) {
  const { locale, setLocale, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Close the mobile menu on Escape and when the viewport grows to desktop.
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const handleBreakpoint = () => {
      if (desktop.matches) closeMenu();
    };

    window.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleBreakpoint);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleBreakpoint);
    };
  }, [menuOpen, closeMenu]);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#experience", label: t.nav.experience },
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
      <nav
        aria-label={siteConfig.name}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6"
      >
        <a
          href="#top"
          data-cursor-target
          aria-label={siteConfig.name}
          className="focus-ring shrink-0 rounded-full ring-1 ring-accent/40 transition-shadow hover:shadow-[0_0_18px_-4px_var(--accent)]"
        >
          <Image
            src={avatarSrc}
            alt=""
            width={36}
            height={36}
            priority
            className="size-9 rounded-full"
          />
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor-target
              className="focus-ring rounded-full px-3 py-2 text-sm whitespace-nowrap text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <LocaleToggle locale={locale} onChange={setLocale} />

          {/* Mobile menu trigger */}
          <button
            type="button"
            data-cursor-target
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="focus-ring flex size-9 items-center justify-center rounded-lg border border-edge bg-surface text-muted transition-colors hover:border-accent/40 hover:text-foreground md:hidden"
          >
            {menuOpen ? (
              <X aria-hidden className="size-4" />
            ) : (
              <Menu aria-hidden className="size-4" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-edge bg-background/95 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-cursor-target
                    onClick={closeMenu}
                    className="focus-ring block rounded-lg px-3 py-2.5 text-base text-muted transition-colors hover:bg-surface hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}

interface LocaleToggleProps {
  locale: Locale;
  onChange: (locale: Locale) => void;
}

function LocaleToggle({ locale, onChange }: LocaleToggleProps) {
  return (
    <div
      role="group"
      aria-label="Language"
      className="flex items-center rounded-full border border-edge bg-surface p-0.5"
    >
      {LOCALES.map((code) => (
        <button
          key={code}
          type="button"
          data-cursor-target
          onClick={() => onChange(code)}
          aria-pressed={locale === code}
          className={cn(
            "focus-ring rounded-full px-2.5 py-1 text-xs font-semibold uppercase transition-colors",
            locale === code
              ? "bg-accent text-background"
              : "text-muted hover:text-foreground",
          )}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
