"use client";

import { certificationsHref } from "@/data/content";
import { useContent } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

export function Achievements() {
  const { about, certifications, events, ui } = useContent();
  return (
    <section id="logros" className="px-6 py-32">
      <div className="mx-auto w-full max-w-4xl">
        <FadeIn>
          <div id="about" className="mb-16 scroll-mt-12">
            <h3 className="mb-4 text-sm font-medium text-neutral-500">{about.experience.label}</h3>
            <ul className="divide-y divide-neutral-200">
              {about.experience.roles.map((r) => (
                <li key={r.company} className="py-3 text-lg font-semibold tracking-tight text-neutral-950">
                  {r.title} <span className="text-neutral-500">@ {r.company}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn>
          <SectionHeading eyebrow={ui.achievements.eyebrow} title={ui.achievements.title} />
        </FadeIn>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {certifications.map((c, i) => (
            <FadeIn key={c.name} delay={i * 0.08} distance={48}>
              <a
                href={"href" in c && c.href ? c.href : certificationsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full items-center gap-5 rounded-[32px] bg-neutral-100 p-6 transition-colors duration-200 hover:bg-neutral-200/70"
              >
                {"image" in c && c.image ? (
                  <img src={c.image} alt={c.name} className="size-20 shrink-0 object-contain" />
                ) : (
                  <span
                    className="flex size-14 shrink-0 items-center justify-center rounded-2xl text-sm font-bold text-white"
                    style={{ background: c.color }}
                  >
                    {c.mark === "aws" ? "aws" : "A"}
                  </span>
                )}
                <div>
                  <p className="font-semibold text-neutral-950">{c.name}</p>
                  <p className="text-sm text-neutral-500">{c.issuer}</p>
                  <p className="text-xs text-neutral-400">{c.date}</p>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {events.map((e, i) => {
            const body = (
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium text-neutral-500">{e.badge}</span>
                <h3 className="text-base font-semibold tracking-tight">{e.name}</h3>
                <p className="text-sm leading-relaxed text-neutral-500">{e.detail}</p>
              </div>
            );
            return (
              <FadeIn key={e.name} delay={i * 0.08} distance={48} className="h-full">
                {e.href ? (
                  <a
                    href={e.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full rounded-[32px] bg-neutral-100 p-6 transition-colors duration-200 hover:bg-neutral-200/70"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="h-full rounded-[32px] bg-neutral-100 p-6">{body}</div>
                )}
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
