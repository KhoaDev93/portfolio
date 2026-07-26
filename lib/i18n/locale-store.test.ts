import { beforeEach, describe, expect, it, vi } from "vitest";

/**
 * The store memoizes its snapshot in module scope, so each test needs a fresh
 * module instance to exercise the localStorage read path.
 */
async function loadStore() {
  vi.resetModules();
  return import("./locale-store");
}

describe("locale-store", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("falls back to the default locale when nothing is stored", async () => {
    const store = await loadStore();
    expect(store.getLocaleSnapshot()).toBe("en");
  });

  it("reads a previously stored locale", async () => {
    window.localStorage.setItem("portfolio-locale", "vi");
    const store = await loadStore();
    expect(store.getLocaleSnapshot()).toBe("vi");
  });

  it("ignores an unsupported stored value", async () => {
    window.localStorage.setItem("portfolio-locale", "klingon");
    const store = await loadStore();
    expect(store.getLocaleSnapshot()).toBe("en");
  });

  it("always reports the default locale for the server snapshot", async () => {
    window.localStorage.setItem("portfolio-locale", "vi");
    const store = await loadStore();
    // Must stay locale-independent or hydration mismatches.
    expect(store.getServerLocaleSnapshot()).toBe("en");
  });

  it("persists a new locale and notifies subscribers", async () => {
    const store = await loadStore();
    const listener = vi.fn();
    store.subscribeToLocale(listener);

    store.setStoredLocale("vi");

    expect(listener).toHaveBeenCalledTimes(1);
    expect(store.getLocaleSnapshot()).toBe("vi");
    expect(window.localStorage.getItem("portfolio-locale")).toBe("vi");
  });

  it("stops notifying after unsubscribe", async () => {
    const store = await loadStore();
    const listener = vi.fn();
    const unsubscribe = store.subscribeToLocale(listener);

    unsubscribe();
    store.setStoredLocale("vi");

    expect(listener).not.toHaveBeenCalled();
  });

  it("still updates in-memory state when localStorage throws", async () => {
    const store = await loadStore();
    const setItem = vi
      .spyOn(window.localStorage, "setItem")
      .mockImplementation(() => {
        throw new Error("QuotaExceededError");
      });

    expect(() => store.setStoredLocale("vi")).not.toThrow();
    expect(store.getLocaleSnapshot()).toBe("vi");

    setItem.mockRestore();
  });
});
