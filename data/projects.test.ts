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

  it("either links out or is explicitly marked internal", () => {
    // A card with neither a link nor the internal flag renders a dead footer.
    for (const project of projects) {
      const hasLink = Boolean(project.demoUrl ?? project.repoUrl);
      expect(
        hasLink || project.internal === true,
        `${project.id} has no link and is not marked internal`,
      ).toBe(true);
    }
  });

  it("attributes internal work to an organisation", () => {
    for (const project of projects.filter((project) => project.internal)) {
      expect(project.org, project.id).toBeTruthy();
    }
  });

  it("states the contribution in both locales when a role is given", () => {
    for (const project of projects.filter((project) => project.role)) {
      expect(project.role!.en.trim(), project.id).not.toBe("");
      expect(project.role!.vi.trim(), project.id).not.toBe("");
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
    const large = projects.filter((project) => project.size === "large");
    expect(large.length).toBeGreaterThanOrEqual(1);
    expect(large.length).toBeLessThan(projects.length);
  });

  it("fills whole bento rows", () => {
    // Large tiles span 2 of the 3 columns, small tiles span 1.
    const columns = projects.reduce(
      (total, project) => total + (project.size === "large" ? 2 : 1),
      0,
    );
    expect(columns % 3, `${columns} columns leaves a ragged last row`).toBe(0);
  });
});
