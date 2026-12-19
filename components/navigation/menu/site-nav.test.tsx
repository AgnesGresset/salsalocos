import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { expect, it } from "vitest";
import deMessages from "@/messages/de.json";
import messages from "@/messages/en.json";
import { SiteNav } from "@/components/navigation/menu/site-nav";
import { locales, paths } from "@/i18n/routing";

const links = [
  { href: `/en${paths.projects}`, label: "Projects" },
  { href: `/en${paths.about}`, label: "About" },
] as const;

it.each(links)("links to $label", ({ href, label }) => {
  const view = render(
    <NextIntlClientProvider locale={locales.en.id} messages={messages}>
      <SiteNav />
    </NextIntlClientProvider>,
  );
  expect(view.getByRole("link", { name: label })).toHaveAttribute("href", href);
});

it("localizes hrefs for German", () => {
  const view = render(
    <NextIntlClientProvider locale={locales.de.id} messages={deMessages}>
      <SiteNav />
    </NextIntlClientProvider>,
  );
  expect(view.getByRole("link", { name: "Projekte" })).toHaveAttribute(
    "href",
    "/de/projekte",
  );
});
