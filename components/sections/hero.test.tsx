import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/components/providers/language-provider";
import { setStoredLocale } from "@/lib/i18n/locale-store";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { siteConfig } from "@/config/site";
import { Hero } from "./hero";

function renderHero() {
  return render(
    <LanguageProvider>
      <Hero />
    </LanguageProvider>,
  );
}

beforeEach(() => {
  setStoredLocale("en");
});

describe("Hero", () => {
  it("renders exactly one h1 for SEO", () => {
    renderHero();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("introduces the site owner by name", () => {
    renderHero();
    expect(screen.getByText(siteConfig.name)).toBeInTheDocument();
    expect(
      screen.getByText(new RegExp(dictionaries.en.hero.greeting)),
    ).toBeInTheDocument();
  });

  it("points the primary CTA at the projects section", () => {
    renderHero();
    expect(
      screen.getByRole("link", {
        name: new RegExp(dictionaries.en.hero.ctaPrimary),
      }),
    ).toHaveAttribute("href", "#projects");
  });

  it("opens the secondary CTA as a mailto link", () => {
    renderHero();
    expect(
      screen.getByRole("link", { name: dictionaries.en.hero.ctaSecondary }),
    ).toHaveAttribute("href", `mailto:${siteConfig.email}`);
  });

  it("lists every highlight chip plus the location", () => {
    renderHero();
    for (const highlight of dictionaries.en.hero.highlights) {
      expect(screen.getByText(highlight)).toBeInTheDocument();
    }
    expect(screen.getByText(siteConfig.location)).toBeInTheDocument();
  });

  it("labels the avatar illustration for screen readers", () => {
    renderHero();
    expect(
      screen.getByRole("img", { name: dictionaries.en.hero.avatarAlt }),
    ).toBeInTheDocument();
  });

  it("translates the whole section into Vietnamese", () => {
    setStoredLocale("vi");
    renderHero();

    expect(
      screen.getByText(new RegExp(dictionaries.vi.hero.greeting)),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: new RegExp(dictionaries.vi.hero.ctaPrimary),
      }),
    ).toBeInTheDocument();
  });
});
