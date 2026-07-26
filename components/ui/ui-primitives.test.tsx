import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BentoGrid, BentoItem } from "./bento-grid";
import { GlowButton } from "./glow-button";
import { SectionHeading } from "./section-heading";
import { LaserFlowCard } from "@/components/effects/laser-flow-card";

describe("GlowButton", () => {
  it("renders as an anchor and forwards href", () => {
    render(<GlowButton href="#projects">See work</GlowButton>);
    expect(screen.getByRole("link", { name: "See work" })).toHaveAttribute(
      "href",
      "#projects",
    );
  });

  it("opts into the cursor lock-on effect", () => {
    render(<GlowButton href="#a">Go</GlowButton>);
    expect(screen.getByRole("link")).toHaveAttribute("data-cursor-target");
  });

  it("carries a keyboard focus ring in every variant", () => {
    const { rerender } = render(<GlowButton href="#a">Primary</GlowButton>);
    expect(screen.getByRole("link").className).toContain("focus-ring");

    rerender(
      <GlowButton href="#a" variant="outline">
        Outline
      </GlowButton>,
    );
    expect(screen.getByRole("link").className).toContain("focus-ring");
  });

  it("applies variant-specific styling", () => {
    const { rerender } = render(<GlowButton href="#a">Primary</GlowButton>);
    expect(screen.getByRole("link").className).toContain("bg-accent");

    rerender(
      <GlowButton href="#a" variant="outline">
        Outline
      </GlowButton>,
    );
    expect(screen.getByRole("link").className).toContain("border-edge");
  });

  it("merges caller classes without dropping base styles", () => {
    render(
      <GlowButton href="#a" className="px-12">
        Wide
      </GlowButton>,
    );
    const link = screen.getByRole("link");
    expect(link.className).toContain("px-12");
    expect(link.className).toContain("rounded-full");
  });
});

describe("BentoGrid", () => {
  it("renders children inside a responsive grid", () => {
    const { container } = render(
      <BentoGrid>
        <BentoItem>a</BentoItem>
      </BentoGrid>,
    );
    const grid = container.firstElementChild;
    expect(grid?.className).toContain("lg:grid-cols-3");
    expect(grid?.className).toContain("grid-cols-1");
  });

  it("spans large items across two columns", () => {
    const { container } = render(<BentoItem large>wide</BentoItem>);
    expect(container.firstElementChild?.className).toContain("sm:col-span-2");
  });

  it("keeps normal items at one column", () => {
    const { container } = render(<BentoItem>narrow</BentoItem>);
    expect(container.firstElementChild?.className).not.toContain(
      "sm:col-span-2",
    );
  });
});

describe("SectionHeading", () => {
  it("renders the kicker, an h2 and the description", () => {
    render(
      <SectionHeading
        kicker="Projects"
        heading="Featured work"
        description="A selection."
      />,
    );

    expect(screen.getByText("Projects")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Featured work" }),
    ).toBeInTheDocument();
    expect(screen.getByText("A selection.")).toBeInTheDocument();
  });

  it("omits the description paragraph when not provided", () => {
    render(<SectionHeading kicker="About" heading="Who I am" />);
    expect(screen.queryByText("A selection.")).not.toBeInTheDocument();
  });
});

describe("LaserFlowCard", () => {
  it("falls back to theme colors when none are given", () => {
    const { container } = render(<LaserFlowCard>content</LaserFlowCard>);
    const card = container.firstElementChild as HTMLElement;

    expect(card.className).toContain("laser-card");
    expect(card.style.getPropertyValue("--laser-color-1")).toBe("");
  });

  it("exposes the provided colors as CSS variables", () => {
    const { container } = render(
      <LaserFlowCard colors={["#111111", "#222222"]}>content</LaserFlowCard>,
    );
    const card = container.firstElementChild as HTMLElement;

    expect(card.style.getPropertyValue("--laser-color-1")).toBe("#111111");
    expect(card.style.getPropertyValue("--laser-color-2")).toBe("#222222");
  });
});
