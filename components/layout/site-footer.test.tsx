import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { expect, it } from "vitest";
import messages from "@/messages/en.json";
import { SiteFooter } from "@/components/layout/site-footer";
import { locales, paths } from "@/i18n/routing";

function renderFooter() {
  return render(
    <NextIntlClientProvider locale={locales.en.id} messages={messages}>
      <SiteFooter />
    </NextIntlClientProvider>,
  );
}

const links = [
  { href: `/en${paths.contact}`, label: "Contact" },
  { href: `/en${paths.imprint}`, label: "Imprint" },
  { href: `/en${paths.privacy}`, label: "Privacy" },
] as const;

it.each(links)("links to $label", ({ href, label }) => {
  const view = renderFooter();
  expect(view.getByRole("link", { name: label })).toHaveAttribute("href", href);
});

it("shows a logo placeholder", () => {
  const view = renderFooter();
  expect(view.getByRole("img", { name: "Logo" })).toBeInTheDocument();
});
