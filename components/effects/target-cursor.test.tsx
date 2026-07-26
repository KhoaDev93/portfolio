import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { setMediaQuery } from "@/vitest.setup";
import { TargetCursor } from "./target-cursor";
import { ChibiAvatar } from "./chibi-avatar";

describe("TargetCursor", () => {
  it("renders nothing on coarse pointers (touch devices)", () => {
    setMediaQuery("(pointer: fine)", false);
    const { container } = render(<TargetCursor />);

    expect(container).toBeEmptyDOMElement();
    expect(document.body.dataset.customCursor).toBeUndefined();
  });

  // Reduced-motion gating lives in target-cursor-reduced-motion.test.tsx:
  // framer-motion caches the media-query result in module scope, so it needs
  // a file of its own to get a clean module registry.

  it("activates on fine pointers and flags the body", () => {
    setMediaQuery("(pointer: fine)", true);
    const { container } = render(<TargetCursor />);

    expect(container).not.toBeEmptyDOMElement();
    expect(document.body.dataset.customCursor).toBe("true");
  });

  it("clears the body flag on unmount so the native cursor returns", () => {
    setMediaQuery("(pointer: fine)", true);
    const { unmount } = render(<TargetCursor />);
    expect(document.body.dataset.customCursor).toBe("true");

    unmount();
    expect(document.body.dataset.customCursor).toBeUndefined();
  });

  it("hides the decorative cursor from assistive tech", () => {
    setMediaQuery("(pointer: fine)", true);
    const { container } = render(<TargetCursor />);

    expect(container.firstElementChild).toHaveAttribute("aria-hidden");
  });
});

describe("ChibiAvatar", () => {
  it("exposes the illustration with the provided label", () => {
    const { getByRole } = render(<ChibiAvatar alt="Chibi developer" />);
    expect(getByRole("img", { name: "Chibi developer" })).toBeInTheDocument();
  });
});
