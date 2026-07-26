import { describe, expect, it } from "vitest";
import { projects } from "./projects";

describe("projects data", () => {
  it("is not empty", () => {
    expect(projects.length).toBeGreaterThan(0);
  });

  it("uses unique ids", () => {
    const ids = projects.map((project) => project.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("provides both locales for every description", () => {
    for (const project of projects) {
      expect(project.description.en.trim(), project.id).not.toBe("");
      expect(project.description.vi.trim(), project.id).not.toBe("");
    }
  });

  it("exposes at least one link per project", () => {
    for (const project of projects) {
      expect(
        project.demoUrl ?? project.repoUrl,
        `${project.id} has no demo or repo link`,
      ).toBeDefined();
    }
  });

  it("only uses absolute https links", () => {
    for (const project of projects) {
      for (const url of [project.demoUrl, project.repoUrl].filter(Boolean)) {
        expect(url, project.id).toMatch(/^https:\/\//);
      }
    }
  });

  it("tags every project", () => {
    for (const project of projects) {
      expect(project.tags.length, project.id).toBeGreaterThan(0);
    }
  });

  it("declares a valid laser color pair", () => {
    for (const project of projects) {
      expect(project.laserColors, project.id).toHaveLength(2);
      for (const color of project.laserColors) {
        expect(color, project.id).toMatch(/^#[0-9a-f]{6}$/i);
      }
    }
  });

  it("keeps the bento grid balanced", () => {
    // Two full-width tiles in a 3-column grid is what the layout is tuned for.
    const large = projects.filter((project) => project.size === "large");
    expect(large.length).toBeGreaterThanOrEqual(1);
    expect(large.length).toBeLessThan(projects.length);
  });
});
