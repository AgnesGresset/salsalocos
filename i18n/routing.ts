import { defineRouting } from "next-intl/routing";

export const paths = {
  home: "/",
  about: "/about",
  projects: "/projects",
  contact: "/contact",
  imprint: "/imprint",
  privacy: "/privacy",
} as const;

export const locales = {
  en: { id: "en", label: "EN" },
  de: { id: "de", label: "DE" },
} as const;

export const localeList = Object.values(locales);

export const routing = defineRouting({
  locales: localeList.map((l) => l.id),
  defaultLocale: locales.en.id,
  pathnames: {
    [paths.home]: "/",
    [paths.about]: {
      en: paths.about,
      de: "/ueber-uns",
    },
    [paths.projects]: {
      en: paths.projects,
      de: "/projekte",
    },
    [paths.contact]: {
      en: paths.contact,
      de: "/kontakt",
    },
    [paths.imprint]: {
      en: paths.imprint,
      de: "/impressum",
    },
    [paths.privacy]: {
      en: paths.privacy,
      de: "/datenschutz",
    },
  },
});
