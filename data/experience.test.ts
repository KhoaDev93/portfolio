import { describe, expect, it } from "vitest";
import { education, experience } from "./experience";

describe("experience data", () => {
  it("is not empty", () => {
    expect(experience.length).toBeGreaterThan(0);
  });

  it("uses unique ids", () => {
    const ids = experience.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("marks exactly one position as current", () => {
    expect(experience.filter((item) => item.current)).toHaveLength(1);
  });

  it("lists the current position first", () => {
    // The timeline renders in array order, newest at the top.
    expect(experience[0].current).toBe(true);
  });

  it("provides both locales for every translated field", () => {
    for (const item of experience) {
      for (const field of ["role", "period", "summary"] as const) {
        expect(item[field].en.trim(), `${item.id}.${field}.en`).not.toBe("");
        expect(item[field].vi.trim(), `${item.id}.${field}.vi`).not.toBe("");
      }
    }
  });

  it("keeps highlight counts in sync across locales", () => {
    // A mismatch means one language silently drops a bullet.
    for (const item of experience) {
      expect(item.highlights.vi.length, item.id).toBe(
        item.highlights.en.length,
      );
    }
  });

  it("has non-empty highlights", () => {
    for (const item of experience) {
      expect(item.highlights.en.length, item.id).toBeGreaterThan(0);
      for (const highlight of [
        ...item.highlights.en,
        ...item.highlights.vi,
      ]) {
        expect(highlight.trim(), item.id).not.toBe("");
      }
    }
  });

  it("records company, location and tech for each role", () => {
    for (const item of experience) {
      expect(item.company.trim(), item.id).not.toBe("");
      expect(item.location.trim(), item.id).not.toBe("");
      expect(item.tech.length, item.id).toBeGreaterThan(0);
    }
  });
});

describe("education data", () => {
  it("uses unique ids", () => {
    const ids = education.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("records school, period and a credential in both locales", () => {
    for (const item of education) {
      expect(item.school.trim(), item.id).not.toBe("");
      expect(item.period.trim(), item.id).not.toBe("");
      expect(item.credential.en.trim(), item.id).not.toBe("");
      expect(item.credential.vi.trim(), item.id).not.toBe("");
    }
  });
});
