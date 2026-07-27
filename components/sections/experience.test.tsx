import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/components/providers/language-provider";
import { setStoredLocale } from "@/lib/i18n/locale-store";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { education, experience } from "@/data/experience";
import { Experience } from "./experience";

function renderExperience() {
  return render(
    <LanguageProvider>
      <Experience />
    </LanguageProvider>,
  );
}

beforeEach(() => {
  setStoredLocale("en");
});

describe("Experience", () => {
  it("renders the section heading", () => {
    renderExperience();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: dictionaries.en.experience.heading,
      }),
    ).toBeInTheDocument();
  });

  it("renders one timeline entry per role", () => {
    renderExperience();
    expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(
      experience.length,
    );
    for (const item of experience) {
      expect(
        screen.getByRole("heading", { level: 3, name: item.role.en }),
      ).toBeInTheDocument();
    }
  });

  it("shows company, location and period for every role", () => {
    renderExperience();
    for (const item of experience) {
      expect(screen.getByText(item.company)).toBeInTheDocument();
      // Roles can share a location, so match all occurrences.
      expect(screen.getAllByText(item.location).length).toBeGreaterThan(0);
      expect(screen.getByText(item.period.en)).toBeInTheDocument();
    }
  });

  it("badges the current role", () => {
    renderExperience();
    expect(
      screen.getByText(dictionaries.en.experience.current),
    ).toBeInTheDocument();
  });

  it("lists every highlight", () => {
    renderExperience();
    for (const highlight of experience[0].highlights.en) {
      expect(screen.getByText(highlight)).toBeInTheDocument();
    }
  });

  it("lists the tech stack", () => {
    renderExperience();
    for (const tech of experience[0].tech) {
      expect(screen.getAllByText(tech).length).toBeGreaterThan(0);
    }
  });

  it("renders the education list", () => {
    renderExperience();
    expect(
      screen.getByText(dictionaries.en.experience.educationTitle),
    ).toBeInTheDocument();

    for (const item of education) {
      expect(screen.getByText(item.school)).toBeInTheDocument();
      expect(screen.getByText(item.credential.en)).toBeInTheDocument();
      expect(screen.getByText(item.period)).toBeInTheDocument();
    }
  });

  it("translates the whole section into Vietnamese", () => {
    setStoredLocale("vi");
    renderExperience();

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: dictionaries.vi.experience.heading,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(experience[0].period.vi)).toBeInTheDocument();
    expect(
      screen.getByText(experience[0].highlights.vi[0]),
    ).toBeInTheDocument();
  });
});
