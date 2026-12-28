"use client";

import { useContent } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

// Numero gigante detras del texto, al estilo de las paginas de producto de Apple.
export function Process() {
  const { services } = useContent();
  return (
    <section id="proceso" className="bg-neutral-50 px-6 py-32">
      <div className="mx-auto w-full max-w-4xl">
        <FadeIn>
          <SectionHeading
            eyebrow={services.processEyebrow}
            title={services.processTitle}
            titleMuted={services.processTitleMuted}
            center
          />
        </FadeIn>
        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
          {services.process.map((p, i) => (
            <FadeIn key={p.step} delay={i * 0.08} className="relative">
              <span
                aria-hidden
                className="block text-7xl font-semibold leading-none tracking-tight text-neutral-200"
              >
                {p.step}
              </span>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-neutral-950">
                {p.name}
              </h3>
              <p className="mt-2 text-lg leading-relaxed text-neutral-600">{p.desc}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
