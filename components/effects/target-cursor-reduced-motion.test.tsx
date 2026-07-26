import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { setMediaQuery } from "@/vitest.setup";
import { TargetCursor } from "./target-cursor";

/**
 * Isolated file on purpose: framer-motion resolves `prefers-reduced-motion`
 * once per module registry, so the query has to be set before the first render
 * of the whole file.
 */
describe("TargetCursor with reduced motion", () => {
  it("renders nothing so no animation runs", () => {
    setMediaQuery("(pointer: fine)", true);
    // framer-motion queries "(prefers-reduced-motion)" without the ": reduce".
    setMediaQuery("(prefers-reduced-motion)", true);

    const { container } = render(<TargetCursor />);

    expect(container).toBeEmptyDOMElement();
    expect(document.body.dataset.customCursor).toBeUndefined();
  });
});
