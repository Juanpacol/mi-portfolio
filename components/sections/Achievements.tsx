"use client";

import { certificationsHref } from "@/data/content";
import { useContent } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

export function Achievements() {
  const { certifications, events, ui } = useContent();
  return (
    <section id="logros" className="px-6 py-20">
      <div className="mx-auto w-full max-w-4xl">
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
              <>
                <div
                  className={`overflow-hidden rounded-3xl bg-white ${
                    "wide" in e && e.wide ? "aspect-[3/2]" : "aspect-square"
                  }`}
                >
                  <img
                    src={e.photo}
                    alt={e.alt}
                    className={`size-full object-cover ${
                      "wide" in e && e.wide ? "object-center" : "scale-[1.08]"
                    }`}
                  />
                </div>
                <div className="mt-5 flex flex-col gap-2">
                  <span className="text-xs font-medium text-neutral-500">{e.badge}</span>
                  <h3 className="text-xl font-semibold tracking-tight">{e.name}</h3>
                  <p className="text-sm leading-relaxed text-neutral-500">{e.detail}</p>
                </div>
              </>
            );
            return (
              <FadeIn key={e.name} delay={i * 0.08} distance={48} className="h-full">
                {e.href ? (
                  <a
                    href={e.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full rounded-[32px] bg-neutral-100 p-4 pb-6 transition-colors duration-200 hover:bg-neutral-200/70"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="h-full rounded-[32px] bg-neutral-100 p-4 pb-6">{body}</div>
                )}
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
