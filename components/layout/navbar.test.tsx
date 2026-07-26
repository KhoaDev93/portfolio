import { beforeEach, describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LanguageProvider } from "@/components/providers/language-provider";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { setStoredLocale } from "@/lib/i18n/locale-store";
import { Navbar } from "./navbar";

// The locale store memoizes its snapshot in module scope, so a test that
// switches to VI would otherwise leak into every test after it.
beforeEach(() => {
  setStoredLocale("en");
});

function renderNavbar() {
  return render(
    <LanguageProvider>
      <Navbar />
    </LanguageProvider>,
  );
}

describe("Navbar", () => {
  // The header mounts behind a framer-motion fade (initial opacity 0), so
  // assert presence rather than computed visibility.
  it("renders the section links in English by default", () => {
    renderNavbar();
    const nav = screen.getByRole("navigation");
    expect(
      within(nav).getByRole("link", { name: "About" }),
    ).toBeInTheDocument();
    expect(
      within(nav).getByRole("link", { name: "Projects" }),
    ).toBeInTheDocument();
    expect(
      within(nav).getByRole("link", { name: "Contact" }),
    ).toBeInTheDocument();
  });

  it("switches every label when the locale changes", async () => {
    const user = userEvent.setup();
    renderNavbar();

    await user.click(screen.getByRole("button", { name: "vi" }));

    const nav = screen.getByRole("navigation");
    expect(
      within(nav).getByRole("link", { name: dictionaries.vi.nav.about }),
    ).toBeInTheDocument();
    expect(
      within(nav).queryByRole("link", { name: "About" }),
    ).not.toBeInTheDocument();
  });

  it("marks the active locale with aria-pressed", async () => {
    const user = userEvent.setup();
    renderNavbar();

    expect(screen.getByRole("button", { name: "en" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await user.click(screen.getByRole("button", { name: "vi" }));

    expect(screen.getByRole("button", { name: "vi" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: "en" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  describe("mobile menu", () => {
    it("starts collapsed", () => {
      renderNavbar();
      expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
        "aria-expanded",
        "false",
      );
    });

    it("opens on trigger click", async () => {
      const user = userEvent.setup();
      renderNavbar();

      await user.click(screen.getByRole("button", { name: "Open menu" }));

      const trigger = screen.getByRole("button", { name: "Close menu" });
      expect(trigger).toHaveAttribute("aria-expanded", "true");
      expect(trigger).toHaveAttribute("aria-controls", "mobile-menu");
    });

    it("closes when a menu link is followed", async () => {
      const user = userEvent.setup();
      renderNavbar();

      await user.click(screen.getByRole("button", { name: "Open menu" }));
      const menu = document.getElementById("mobile-menu");
      expect(menu).not.toBeNull();

      await user.click(within(menu!).getByRole("link", { name: "About" }));

      expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
        "aria-expanded",
        "false",
      );
    });

    it("closes on Escape", async () => {
      const user = userEvent.setup();
      renderNavbar();

      await user.click(screen.getByRole("button", { name: "Open menu" }));
      await user.keyboard("{Escape}");

      expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
        "aria-expanded",
        "false",
      );
    });
  });
});
