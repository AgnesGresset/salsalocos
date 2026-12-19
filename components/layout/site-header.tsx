import { focusRingClass } from "@/components/styles";
import { LanguageSwitcher } from "@/components/navigation/language/language-switcher";
import { SiteNav } from "@/components/navigation/menu/site-nav";
import { Link } from "@/i18n/navigation";
import { paths } from "@/i18n/routing";

const titleClass = `${focusRingClass} block py-6 text-2xl text-primary`;

export function SiteHeader() {
  return (
    <header className="bg-tertiary sticky top-0">
      <div className="flex items-center justify-between px-6">
        <Link className={titleClass} href={paths.home}>
          Salsa Locos
        </Link>
        <LanguageSwitcher />
      </div>
      <SiteNav />
    </header>
  );
}
