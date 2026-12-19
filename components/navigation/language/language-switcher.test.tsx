import { fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { expect, it, vi } from "vitest";
import messages from "@/messages/en.json";
import { LanguageSwitcher } from "@/components/navigation/language/language-switcher";
import { locales, paths } from "@/i18n/routing";

const { replace } = vi.hoisted(() => ({ replace: vi.fn() }));

vi.mock("@/i18n/navigation", async () => {
  const { paths } = await import("@/i18n/routing");
  return {
    usePathname: () => paths.about,
    useRouter: () => ({ replace }),
  };
});

function renderSwitcher() {
  return render(
    <NextIntlClientProvider locale={locales.en.id} messages={messages}>
      <LanguageSwitcher />
    </NextIntlClientProvider>,
  );
}

it("marks the current locale as pressed", () => {
  renderSwitcher();
  expect(screen.getByRole("button", { name: "EN" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

it("switches locale on click", () => {
  renderSwitcher();
  fireEvent.click(screen.getByRole("button", { name: "DE" }));
  expect(replace).toHaveBeenCalledWith(paths.about, { locale: locales.de.id });
});
