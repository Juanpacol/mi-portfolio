"use client";

import { useLang, type Lang } from "@/lib/i18n";

const options: Lang[] = ["es", "en"];

export function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label="Language"
      className="fixed right-5 top-5 z-50 flex rounded-full border border-neutral-200 bg-white/80 p-1 text-xs font-medium shadow-sm backdrop-blur-xl"
    >
      {options.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-3 py-1.5 uppercase transition-colors duration-200 ${
            lang === l ? "bg-neutral-950 text-white" : "text-neutral-500 hover:text-neutral-900"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
