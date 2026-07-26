import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/components/providers/language-provider";
import { setStoredLocale } from "@/lib/i18n/locale-store";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { techStack } from "@/data/tech-stack";
import { About } from "./about";

function renderAbout() {
  return render(
    <LanguageProvider>
      <About />
    </LanguageProvider>,
  );
}

beforeEach(() => {
  setStoredLocale("en");
});

describe("About", () => {
  it("renders every paragraph", () => {
    renderAbout();
    for (const paragraph of dictionaries.en.about.paragraphs) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }
  });

  it("renders each stat as a definition pair", () => {
    renderAbout();
    for (const stat of dictionaries.en.about.stats) {
      expect(screen.getByText(stat.value)).toBeInTheDocument();
      expect(screen.getByText(stat.label)).toBeInTheDocument();
    }
  });

  it("duplicates the tech stack so the marquee can loop seamlessly", () => {
    const { container } = renderAbout();
    const items = container.querySelectorAll(".logo-loop-mask li");
    expect(items).toHaveLength(techStack.length * 2);
  });

  it("hides the duplicated marquee list from screen readers", () => {
    const { container } = renderAbout();
    const lists = container.querySelectorAll(".logo-loop-mask ul");

    expect(lists).toHaveLength(2);
    expect(lists[0]).not.toHaveAttribute("aria-hidden", "true");
    expect(lists[1]).toHaveAttribute("aria-hidden", "true");
  });

  it("translates into Vietnamese", () => {
    setStoredLocale("vi");
    renderAbout();
    expect(
      screen.getByText(dictionaries.vi.about.paragraphs[0]),
    ).toBeInTheDocument();
  });
});
