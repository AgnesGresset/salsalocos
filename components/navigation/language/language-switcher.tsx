"use client";

import { useLocale, useTranslations } from "next-intl";
import { focusRingClass } from "@/components/styles";
import { usePathname, useRouter } from "@/i18n/navigation";
import { localeList } from "@/i18n/routing";

const buttonClass = `${focusRingClass} border-secondary rounded-full border px-3 py-1 text-sm`;

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("aria");

  return (
    <div className="flex gap-2" role="group" aria-label={t("language")}>
      {localeList.map((l) => {
        const pressed = locale === l.id;
        return (
          <button
            key={l.id}
            type="button"
            aria-pressed={pressed}
            onClick={() => router.replace(pathname, { locale: l.id })}
            className={`${buttonClass} ${pressed ? "bg-primary text-tertiary" : "text-primary"}`}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
