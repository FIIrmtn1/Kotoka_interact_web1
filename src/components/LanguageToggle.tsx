"use client";

import { useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";

export default function LanguageToggle() {
  const locale = useLocale();
  const t = useTranslations("common");
  const router = useRouter();
  const pathname = usePathname();
  const nextLocale = locale === "th" ? "en" : "th";

  useEffect(() => {
    window.localStorage.setItem("kotoka-locale", locale);
  }, [locale]);

  return (
    <button
      type="button"
      onClick={() => router.replace(pathname, { locale: nextLocale })}
      className="locale-toggle"
      aria-label={t("toggleAria", { locale: nextLocale.toUpperCase() })}
    >
      <span className={locale === "th" ? "is-active" : ""}>TH</span>
      <span className={locale === "en" ? "is-active" : ""}>EN</span>
    </button>
  );
}
