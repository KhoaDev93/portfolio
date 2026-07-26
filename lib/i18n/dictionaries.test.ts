import { describe, expect, it } from "vitest";
import { DEFAULT_LOCALE, dictionaries, isLocale } from "./dictionaries";

/** Recursively collect dot-paths of every leaf value in an object tree. */
function leafPaths(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((entry, index) =>
      typeof entry === "object" && entry !== null
        ? leafPaths(entry, `${prefix}[${index}]`)
        : [`${prefix}[${index}]`],
    );
  }

  if (typeof value === "object" && value !== null) {
    return Object.entries(value).flatMap(([key, child]) =>
      leafPaths(child, prefix ? `${prefix}.${key}` : key),
    );
  }

  return [prefix];
}

describe("dictionaries", () => {
  it("exposes exactly the supported locales", () => {
    expect(Object.keys(dictionaries).sort()).toEqual(["en", "vi"]);
  });

  it("keeps EN and VI structurally identical", () => {
    // Guards against shipping a locale with a missing or extra translation key.
    expect(leafPaths(dictionaries.vi).sort()).toEqual(
      leafPaths(dictionaries.en).sort(),
    );
  });

  it("has no empty or untranslated placeholder strings", () => {
    for (const [locale, dictionary] of Object.entries(dictionaries)) {
      const flatten = (value: unknown): string[] =>
        typeof value === "string"
          ? [value]
          : Array.isArray(value)
            ? value.flatMap(flatten)
            : typeof value === "object" && value !== null
              ? Object.values(value).flatMap(flatten)
              : [];

      for (const text of flatten(dictionary)) {
        expect(text.trim(), `empty string in "${locale}"`).not.toBe("");
        expect(text, `TODO left in "${locale}"`).not.toMatch(/TODO|FIXME|XXX/i);
      }
    }
  });

  it("defaults to English", () => {
    expect(DEFAULT_LOCALE).toBe("en");
  });

  describe("isLocale", () => {
    it("accepts supported locales", () => {
      expect(isLocale("en")).toBe(true);
      expect(isLocale("vi")).toBe(true);
    });

    it("rejects anything else", () => {
      expect(isLocale("fr")).toBe(false);
      expect(isLocale(null)).toBe(false);
      expect(isLocale(undefined)).toBe(false);
      expect(isLocale(42)).toBe(false);
    });
  });
});
