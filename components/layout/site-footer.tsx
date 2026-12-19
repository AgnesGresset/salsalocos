import { useTranslations } from "next-intl";
import { LinkList, type SiteLink } from "@/components/ui/link-list";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { paths } from "@/i18n/routing";

export function SiteFooter() {
  const t = useTranslations("footer");
  const tAria = useTranslations("aria");

  const links: readonly SiteLink[] = [
    { href: paths.contact, label: t("contact") },
    { href: paths.imprint, label: t("imprint") },
    { href: paths.privacy, label: t("privacy") },
  ];

  return (
    <footer className="border-secondary flex flex-wrap items-center justify-between gap-6 border-t px-6 py-8">
      <LinkList items={links} label={tAria("footerNav")} />
      <ThemeSwitcher />
      <div
        className="border-secondary text-primary grid size-16 place-items-center border text-xs"
        role="img"
        aria-label="Logo"
      >
        Logo
      </div>
    </footer>
  );
}
