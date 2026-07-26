import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("joins plain class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("drops falsy values", () => {
    expect(cn("a", false && "b", undefined, null, "c")).toBe("a c");
  });

  it("lets the later Tailwind utility win on conflict", () => {
    expect(cn("px-2", "px-6")).toBe("px-6");
    expect(cn("text-muted", "text-accent")).toBe("text-accent");
  });

  it("keeps utilities that only look similar", () => {
    expect(cn("px-2", "py-6")).toBe("px-2 py-6");
  });
});
