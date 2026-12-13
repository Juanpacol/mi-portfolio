"use client";

import { email } from "@/data/content";
import { useContent } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

export function CaseStudy() {
  const c = useContent().caseStudy;
  return (
    <section id="caso" className="px-6 py-20">
      <div className="mx-auto w-full max-w-4xl">
        <FadeIn>
          <SectionHeading eyebrow={c.eyebrow} title={c.title} />
          <div className="-mt-2 mb-8 flex flex-wrap gap-2">
            {c.chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full bg-neutral-100 px-3.5 py-1.5 text-sm text-neutral-600"
              >
                {chip}
              </span>
            ))}
          </div>
        </FadeIn>

        <FadeIn distance={48}>
          <div className="grid grid-cols-1 gap-8 rounded-[32px] bg-neutral-100 p-6 md:grid-cols-5 md:p-8">
            <div className="md:col-span-2">
              <div className="aspect-square overflow-hidden rounded-3xl bg-white">
                <img
                  src={c.photo}
                  alt={c.photoAlt}
                  className="size-full scale-[1.08] object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-6 md:col-span-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                  {c.labels.problem}
                </p>
                <p className="mt-2 text-neutral-700">{c.problem}</p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                  {c.labels.solution}
                </p>
                <ol className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {c.steps.map((s, i) => (
                    <li key={s.name} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
                      <span className="flex size-6 items-center justify-center rounded-full bg-neutral-950 text-xs font-semibold text-white">
                        {i + 1}
                      </span>
                      <p className="mt-3 font-semibold">{s.name}</p>
                      <p className="mt-1 text-sm text-neutral-500">{s.desc}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                  {c.labels.result}
                </p>
                <p className="mt-2 text-neutral-700">{c.result}</p>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-[32px] bg-neutral-100 p-8">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">{c.labels.role}</p>
            <p className="mt-2 text-neutral-700">{c.role}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {c.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-white px-3 py-1 text-xs font-medium text-neutral-700 shadow-sm ring-1 ring-black/5"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] bg-neutral-100 p-8">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
              {c.labels.why}
            </p>
            <p className="mt-2 text-neutral-700">{c.why}</p>
            <a
              href={`mailto:${email}`}
              className="mt-5 inline-block rounded-full bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-85"
            >
              {c.cta}
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
