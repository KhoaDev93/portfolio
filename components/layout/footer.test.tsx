import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/components/providers/language-provider";
import { setStoredLocale } from "@/lib/i18n/locale-store";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { siteConfig } from "@/config/site";
import { Footer } from "./footer";
import { SkipLink } from "./skip-link";

function renderIn(ui: React.ReactNode) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

beforeEach(() => {
  setStoredLocale("en");
});

describe("Footer", () => {
  it("shows the current year and owner name", () => {
    renderIn(<Footer />);
    const year = new Date().getFullYear();
    expect(
      screen.getByText(new RegExp(`${year}\\s+${siteConfig.name}`)),
    ).toBeInTheDocument();
  });

  it("credits the stack", () => {
    renderIn(<Footer />);
    expect(
      screen.getByText(dictionaries.en.footer.builtWith),
    ).toBeInTheDocument();
  });

  it("translates into Vietnamese", () => {
    setStoredLocale("vi");
    renderIn(<Footer />);
    expect(
      screen.getByText(dictionaries.vi.footer.builtWith),
    ).toBeInTheDocument();
  });
});

describe("SkipLink", () => {
  it("targets the main landmark", () => {
    renderIn(<SkipLink />);
    expect(
      screen.getByRole("link", { name: dictionaries.en.nav.skipToContent }),
    ).toHaveAttribute("href", "#main");
  });

  it("keeps a visible focus ring", () => {
    renderIn(<SkipLink />);
    expect(screen.getByRole("link").className).toContain("focus-ring");
  });

  it("translates into Vietnamese", () => {
    setStoredLocale("vi");
    renderIn(<SkipLink />);
    expect(
      screen.getByRole("link", { name: dictionaries.vi.nav.skipToContent }),
    ).toBeInTheDocument();
  });
});
