import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/components/providers/language-provider";
import { setStoredLocale } from "@/lib/i18n/locale-store";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { siteConfig } from "@/config/site";
import { Contact } from "./contact";

function renderContact() {
  return render(
    <LanguageProvider>
      <Contact />
    </LanguageProvider>,
  );
}

beforeEach(() => {
  setStoredLocale("en");
});

describe("Contact", () => {
  it("renders the section heading", () => {
    renderContact();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: dictionaries.en.contact.heading,
      }),
    ).toBeInTheDocument();
  });

  it("links GitHub, LinkedIn and Email", () => {
    renderContact();

    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      siteConfig.links.github,
    );
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      siteConfig.links.linkedin,
    );
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      `mailto:${siteConfig.email}`,
    );
  });

  it("opens social profiles in a new tab but keeps mailto in place", () => {
    renderContact();

    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "target",
      "_blank",
    );
    expect(
      screen.getByRole("link", { name: "Email" }),
    ).not.toHaveAttribute("target");
  });

  it("renders the email CTA", () => {
    renderContact();
    expect(
      screen.getByRole("link", {
        name: new RegExp(dictionaries.en.contact.emailCta),
      }),
    ).toHaveAttribute("href", `mailto:${siteConfig.email}`);
  });

  it("translates into Vietnamese", () => {
    setStoredLocale("vi");
    renderContact();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: dictionaries.vi.contact.heading,
      }),
    ).toBeInTheDocument();
  });
});
