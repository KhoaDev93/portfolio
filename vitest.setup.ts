import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

/**
 * jsdom implements neither matchMedia nor localStorage quota behaviour, and
 * several components branch on both. Provide a controllable stub.
 */
const mediaQueryStore = new Map<string, boolean>();

export function setMediaQuery(query: string, matches: boolean): void {
  mediaQueryStore.set(query, matches);
}

vi.stubGlobal(
  "matchMedia",
  vi.fn((query: string) => ({
    matches: mediaQueryStore.get(query) ?? false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
);

/** framer-motion's `whileInView` needs IntersectionObserver, absent in jsdom. */
class IntersectionObserverStub implements IntersectionObserver {
  readonly root = null;
  readonly rootMargin = "";
  readonly thresholds: readonly number[] = [];
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
  takeRecords = vi.fn(() => []);
}

vi.stubGlobal("IntersectionObserver", IntersectionObserverStub);

/** jsdom logs "Not implemented" for scrollTo; hash links in tests trigger it. */
vi.stubGlobal("scrollTo", vi.fn());

afterEach(() => {
  cleanup();
  mediaQueryStore.clear();
  window.localStorage.clear();
});
