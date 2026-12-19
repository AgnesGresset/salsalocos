"use client";

import { useTranslations } from "next-intl";
import { LinkList, type SiteLink } from "@/components/ui/link-list";
import { useHideOnScroll } from "@/components/navigation/menu/use-hide-on-scroll";
import { paths } from "@/i18n/routing";

export function SiteNav() {
  const hidden = useHideOnScroll();
  const t = useTranslations("nav");
  const tAria = useTranslations("aria");

  if (hidden) {
    return null;
  }

  const links: readonly SiteLink[] = [
    { href: paths.projects, label: t("projects") },
    { href: paths.about, label: t("about") },
  ];

  return (
    <div className="px-6 pb-4">
      <LinkList items={links} label={tAria("mainNav")} />
    </div>
  );
}
