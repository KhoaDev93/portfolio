import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/components/providers/language-provider";
import { setStoredLocale } from "@/lib/i18n/locale-store";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { projects } from "@/data/projects";
import { Projects } from "./projects";

function renderProjects() {
  return render(
    <LanguageProvider>
      <Projects />
    </LanguageProvider>,
  );
}

beforeEach(() => {
  setStoredLocale("en");
});

describe("Projects", () => {
  it("renders a card for every project", () => {
    renderProjects();
    expect(screen.getAllByRole("article")).toHaveLength(projects.length);
    for (const project of projects) {
      expect(
        screen.getByRole("heading", { level: 3, name: project.title }),
      ).toBeInTheDocument();
    }
  });

  it("shows the description for the active locale", () => {
    renderProjects();
    expect(screen.getByText(projects[0].description.en)).toBeInTheDocument();
    expect(
      screen.queryByText(projects[0].description.vi),
    ).not.toBeInTheDocument();
  });

  it("swaps descriptions when the locale changes", () => {
    setStoredLocale("vi");
    renderProjects();
    expect(screen.getByText(projects[0].description.vi)).toBeInTheDocument();
  });

  it("numbers the cards in order", () => {
    renderProjects();
    projects.forEach((_, index) => {
      expect(screen.getByText(`0${index + 1}`)).toBeInTheDocument();
    });
  });

  it("renders every tag", () => {
    renderProjects();
    for (const tag of projects[0].tags) {
      expect(screen.getAllByText(tag).length).toBeGreaterThan(0);
    }
  });

  it("opens any external link safely in a new tab", () => {
    renderProjects();
    // All current work is closed-source, so this guards future public links.
    const externalLinks = screen
      .queryAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("http"));

    for (const link of externalLinks) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
      expect(link).toHaveAttribute("rel", expect.stringContaining("noreferrer"));
    }
  });

  it("only renders link affordances that have a URL", () => {
    renderProjects();
    const demoCount = projects.filter((project) => project.demoUrl).length;
    const repoCount = projects.filter((project) => project.repoUrl).length;

    expect(
      screen.queryAllByRole("link", {
        name: new RegExp(dictionaries.en.projects.liveDemo),
      }),
    ).toHaveLength(demoCount);
    expect(
      screen.queryAllByRole("link", {
        name: new RegExp(dictionaries.en.projects.sourceCode),
      }),
    ).toHaveLength(repoCount);
  });

  it("says the source is closed whenever there is no repo link", () => {
    renderProjects();
    const internalCount = projects.filter(
      (project) => project.internal && !project.repoUrl,
    ).length;

    expect(
      screen.queryAllByText(dictionaries.en.projects.internalNote),
    ).toHaveLength(internalCount);
  });

  it("never leaves a card footer with nothing in it", () => {
    for (const project of projects) {
      const hasFooterContent =
        Boolean(project.demoUrl) ||
        Boolean(project.repoUrl) ||
        project.internal === true;
      expect(hasFooterContent, project.id).toBe(true);
    }
  });

  it("credits the organisation and states the contribution", () => {
    renderProjects();
    for (const project of projects) {
      if (project.org) {
        expect(screen.getAllByText(project.org).length).toBeGreaterThan(0);
      }
      if (project.role) {
        expect(screen.getByText(project.role.en)).toBeInTheDocument();
      }
    }
  });

  it("applies each project's laser colors to the card", () => {
    const { container } = renderProjects();
    const cards = container.querySelectorAll<HTMLElement>(".laser-card");

    expect(cards).toHaveLength(projects.length);
    cards.forEach((card, index) => {
      expect(card.style.getPropertyValue("--laser-color-1")).toBe(
        projects[index].laserColors[0],
      );
      expect(card.style.getPropertyValue("--laser-color-2")).toBe(
        projects[index].laserColors[1],
      );
    });
  });
});
