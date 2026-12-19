import { ThemeProvider } from "next-themes";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, it } from "vitest";
import { ThemeSwitcher } from "@/components/theme-switcher";

function renderSwitcher() {
  return render(
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="tedoy"
      enableSystem={false}
    >
      <ThemeSwitcher />
    </ThemeProvider>,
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
