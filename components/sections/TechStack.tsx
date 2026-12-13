"use client";

import { useContent } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";
import { FadeIn } from "@/components/ui/FadeIn";

export function TechStack() {
  const { techStack, ui } = useContent();
  return (
    <section className="px-6 py-20">
      <div className="mx-auto w-full max-w-4xl">
        <FadeIn>
          <SectionHeading eyebrow={ui.tech.eyebrow} title={ui.tech.title} />
        </FadeIn>
        <div className="flex flex-col gap-10">
          {techStack.map((group) => (
            <FadeIn key={group.label}>
              <h3 className="mb-4 text-sm font-medium text-neutral-500">{group.label}</h3>
              <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {group.items.map((t) => (
                  <div key={t.name} className="flex items-center gap-4">
                    <TechIcon name={t.name} />
                    <div>
                      <p className="font-semibold text-neutral-950">{t.name}</p>
                      <p className="text-sm text-neutral-500">{t.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
