"use client";

import { useLanguage } from "@/components/providers/language-provider";

/** Visually hidden until focused — first tab stop for keyboard users. */
export function SkipLink() {
  const { t } = useLanguage();

  return (
    <a
      href="#main"
      className="skip-link focus-ring rounded-lg border border-accent/40 bg-surface px-4 py-2 text-sm font-semibold text-accent"
    >
      {t.nav.skipToContent}
    </a>
  );
}
