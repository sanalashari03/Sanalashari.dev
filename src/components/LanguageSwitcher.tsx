"use client";

import { Languages } from "lucide-react";
import { useDict, useLocale } from "@/i18n/LocaleProvider";
import { LOCALE_COOKIE, type Locale } from "@/i18n/config";
import { trackEvent } from "./Analytics";

/**
 * English ⇄ Arabic switch. Stores the choice in the `lang` cookie; the server
 * then renders every page in that language (Arabic is right-to-left).
 */
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const t = useDict();

  function choose(next: Locale) {
    if (next === locale) return;
    trackEvent("language_change", { language: next });
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; SameSite=Lax`;
    // Clean up the cookie used by the earlier Google Translate version, if present.
    document.cookie = "googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    window.location.reload();
  }

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] p-1" role="group" aria-label={t.nav.language}>
      {!compact && <Languages className="mx-1 h-4 w-4 text-gray-400" aria-hidden="true" />}
      {(["en", "ar"] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => choose(l)}
          aria-pressed={locale === l}
          className={`min-h-[32px] rounded-full px-3 text-xs font-semibold transition ${
            locale === l ? "bg-white/15 text-white" : "text-gray-400 hover:text-white"
          }`}
        >
          {l === "en" ? "EN" : "عربي"}
        </button>
      ))}
    </div>
  );
}
