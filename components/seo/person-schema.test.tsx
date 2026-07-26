import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";

function readSchema(): Record<string, unknown> {
  const script = document.querySelector(
    'script[type="application/ld+json"]',
  ) as HTMLScriptElement | null;
  expect(script, "no JSON-LD script rendered").not.toBeNull();
  return JSON.parse(script!.innerHTML) as Record<string, unknown>;
}

async function renderWithLinks(links: Record<string, string>) {
  vi.resetModules();
  vi.doMock("@/config/site", () => ({
    siteConfig: {
      name: "Test Person",
      initials: "TP",
      role: "Front-End Developer",
      email: "test@example.com",
      location: "Ho Chi Minh City, Vietnam",
      links,
      url: "https://example.test",
    },
  }));

  const { PersonSchema } = await import("./person-schema");
  render(<PersonSchema />);
  return readSchema();
}

describe("PersonSchema", () => {
  it("emits a valid Person schema", async () => {
    const schema = await renderWithLinks({
      github: "https://github.com/real-user",
    });

    expect(schema["@context"]).toBe("https://schema.org");
    expect(schema["@type"]).toBe("Person");
    expect(schema.name).toBe("Test Person");
    expect(schema.jobTitle).toBe("Front-End Developer");
    expect(schema.url).toBe("https://example.test");
  });

  it("includes real social links in sameAs", async () => {
    const schema = await renderWithLinks({
      github: "https://github.com/real-user",
      linkedin: "https://www.linkedin.com/in/real-user",
    });

    expect(schema.sameAs).toEqual([
      "https://github.com/real-user",
      "https://www.linkedin.com/in/real-user",
    ]);
  });

  it("omits placeholder links so we never publish dead URLs", async () => {
    const schema = await renderWithLinks({
      github: "https://github.com/your-username",
      linkedin: "https://www.linkedin.com/in/your-username",
    });

    expect(schema).not.toHaveProperty("sameAs");
  });

  it("keeps only the real link when links are mixed", async () => {
    const schema = await renderWithLinks({
      github: "https://github.com/your-username",
      linkedin: "https://www.linkedin.com/in/real-user",
    });

    expect(schema.sameAs).toEqual(["https://www.linkedin.com/in/real-user"]);
  });
});
