import { fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { ThemeProvider } from "next-themes";
import { beforeEach, expect, it } from "vitest";
import messages from "@/messages/en.json";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { locales } from "@/i18n/routing";

function renderSwitcher() {
  return render(
    <NextIntlClientProvider locale={locales.en.id} messages={messages}>
      <ThemeProvider
        attribute="data-theme"
        defaultTheme="tedoy"
        enableSystem={false}
      >
        <ThemeSwitcher />
      </ThemeProvider>
    </NextIntlClientProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});

it("marks TeDoy as pressed by default", () => {
  renderSwitcher();
  expect(screen.getByRole("button", { name: "TeDoy" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

it("switches the theme on click", () => {
  renderSwitcher();
  fireEvent.click(screen.getByRole("button", { name: "Vengo" }));
  expect(document.documentElement).toHaveAttribute("data-theme", "vengo");
  expect(screen.getByRole("button", { name: "Vengo" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});
