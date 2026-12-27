"use client";

import { useState } from "react";
import { AppWindow, ChevronDown, Cloud, Rocket, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { email } from "@/data/content";
import { useContent } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { ProjectVideo } from "@/components/ui/ProjectVideo";

const icons = { app: AppWindow, ai: Sparkles, cloud: Cloud, rocket: Rocket };

export function Services() {
  const { services, ui } = useContent();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="servicios" className="px-6 py-20">
      <div className="mx-auto w-full max-w-4xl">
        <FadeIn>
          <SectionHeading eyebrow={services.eyebrow} title={services.title} />
        </FadeIn>

        <div className="flex flex-col gap-3">
          {services.items.map((s, i) => {
            const Icon = icons[s.icon as keyof typeof icons];
            const isOpen = open === i;
            return (
              <FadeIn key={s.name} delay={i * 0.06} distance={48}>
                <div className="overflow-hidden rounded-[28px] bg-neutral-100 transition-colors duration-200 hover:bg-neutral-200/70">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-5 px-6 py-5 text-left"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white text-neutral-900 shadow-sm ring-1 ring-black/5">
                      <Icon className="size-6" strokeWidth={1.6} />
                    </span>
                    <span className="flex-1">
                      <span className="block text-xl font-semibold tracking-tight">{s.name}</span>
                      <span className="block text-sm text-neutral-500">{s.desc}</span>
                    </span>
                    <ChevronDown
                      className={`size-5 shrink-0 text-neutral-400 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.44, 0, 0.56, 1] }}
                      >
                        <div className="flex flex-col items-start gap-5 px-6 pb-6 md:pl-[5.5rem]">
                          <p className="text-neutral-600">{s.detail}</p>
                          {"video" in s && s.video && (
                            <ProjectVideo video={s.video} label={`Demo: ${s.name}`} className="rounded-2xl" />
                          )}
                          <div>
                            <p className="mb-2 text-xs font-medium uppercase tracking-widest text-neutral-400">
                              {ui.services.includes}
                            </p>
                            <ul className="flex flex-col gap-1.5">
                              {s.includes.map((item) => (
                                <li key={item} className="flex gap-2 text-sm text-neutral-700">
                                  <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-neutral-400" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <p className="text-sm text-neutral-700">
                            <span className="font-semibold text-neutral-950">{ui.services.idealFor}</span>
                            {s.idealFor}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                            <span className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                              {ui.services.examples}
                            </span>
                            {s.examples.map((ex) => (
                              <a
                                key={ex.label}
                                href={ex.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 underline-offset-4 transition-opacity hover:underline hover:opacity-80"
                              >
                                {ex.label} ↗
                              </a>
                            ))}
                          </div>
                          <a
                            href={`mailto:${email}`}
                            className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-85"
                          >
                            {ui.services.cta}
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.process.map((p, i) => (
            <FadeIn key={p.step} delay={i * 0.08}>
              <span className="flex size-9 items-center justify-center rounded-full bg-neutral-950 text-sm font-semibold text-white">
                {p.step}
              </span>
              <h4 className="mt-4 text-lg font-semibold">{p.name}</h4>
              <p className="mt-1 text-sm text-neutral-500">{p.desc}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
