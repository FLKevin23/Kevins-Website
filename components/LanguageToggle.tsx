"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-full border border-foreground/15 p-1 text-sm font-medium">
      {(["de", "en"] as const).map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          aria-pressed={language === lang}
          className={`rounded-full px-2.5 py-1 uppercase tracking-wide transition-colors ${
            language === lang
              ? "bg-accent text-background"
              : "text-muted hover:text-foreground"
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
