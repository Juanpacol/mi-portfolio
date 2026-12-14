"use client";

import { email, siteMeta, socials } from "@/data/content";
import { useContent } from "@/lib/i18n";
import { FadeIn } from "@/components/ui/FadeIn";

export function Footer() {
  const { hero, ui } = useContent();
  return (
    <footer className="px-6 pb-40 pt-20">
      <div className="mx-auto w-full max-w-4xl">
        <FadeIn className="rounded-[32px] bg-neutral-100 p-6 text-center sm:p-10">
          <h2 className="text-4xl font-semibold tracking-tight">{ui.footer.title}</h2>
          <a
            href={`mailto:${email}`}
            className="mt-4 inline-block break-all text-sm text-neutral-500 sm:text-base transition-colors hover:text-neutral-950"
          >
            {email}
          </a>
        </FadeIn>
        <div className="mt-16 flex flex-col items-center gap-6 text-center">
          <p className="text-2xl font-semibold tracking-tight">
            {hero.greeting}.
            <br />
            <span className="text-neutral-500">{ui.footer.line}</span>
          </p>
          <div className="flex gap-6 text-sm text-neutral-500">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-950">
                {s.label}
              </a>
            ))}
          </div>
          <p className="text-xs text-neutral-400">
            © {new Date().getFullYear()} {siteMeta.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
