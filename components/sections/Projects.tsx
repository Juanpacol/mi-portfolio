"use client";

import { useRef, useState } from "react";
import { useContent } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { ProjectVideo } from "@/components/ui/ProjectVideo";

// Framer original: carrusel por swipe, tarjetas vecinas atenuadas y puntos de paginación.
export function Projects() {
  const { projects, ui } = useContent();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let dist = Infinity;
    Array.from(el.children).forEach((c, i) => {
      const node = c as HTMLElement;
      const d = Math.abs(node.offsetLeft + node.offsetWidth / 2 - mid);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    setActive(best);
  };

  const goTo = (i: number) => {
    const node = ref.current?.children[i] as HTMLElement | undefined;
    node?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <section id="proyectos" className="py-32">
      <div className="mx-auto flex w-full max-w-4xl items-end justify-between px-6">
        <FadeIn>
          <SectionHeading eyebrow={ui.projects.eyebrow} title={ui.projects.title} />
        </FadeIn>
        <a
          href="https://github.com/Juanpacol?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="mb-8 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-85"
        >
          {ui.projects.all}
        </a>
      </div>
      <div
        ref={ref}
        onScroll={onScroll}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:px-[max(1.5rem,calc((100vw-56rem)/2))]"
      >
        {projects.map((p, i) => (
          <article
            key={p.name}
            style={{ opacity: i === active ? 1 : 0.4 }}
            className="flex w-[85vw] max-w-4xl shrink-0 snap-center flex-col gap-8 overflow-hidden rounded-3xl bg-neutral-50 p-8 transition-opacity duration-500 ease-out md:w-[56rem] md:flex-row md:items-center"
          >
            <div className="flex flex-col items-start gap-4 md:w-[38%]">
              <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>
              <div>
                <p className="text-4xl font-semibold tracking-tight text-neutral-950">{p.metric}</p>
                <p className="mt-1 text-sm text-neutral-500">{p.metricLabel}</p>
              </div>
              <p className="text-sm leading-relaxed text-neutral-500">{p.description}</p>
              <ul className="flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-full bg-neutral-200/70 px-2.5 py-1 text-xs text-neutral-700">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-2 flex flex-wrap items-center gap-5">
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-blue-600 transition-opacity duration-200 hover:opacity-70"
                  >
                    {ui.projects.demo} ›
                  </a>
                )}
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-blue-600 transition-opacity duration-200 hover:opacity-70"
                >
                  {ui.projects.code} ›
                </a>
              </div>
            </div>
            <div
              className={`relative w-full overflow-hidden rounded-3xl shadow-lg ring-1 ring-black/5 md:flex-1 ${
                p.video ? "aspect-video" : "aspect-[16/10]"
              }`}
            >
              {p.video ? (
                <ProjectVideo video={p.video} label={`Demo: ${p.name}`} />
              ) : p.image ? (
                <img src={p.image} alt={`${ui.projects.shotOf} ${p.name}`} className="size-full object-cover object-top" />
              ) : (
                <div className={`size-full bg-gradient-to-br ${p.gradient}`} aria-hidden />
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {projects.map((p, i) => (
          <button
            key={p.name}
            aria-label={`${ui.projects.goTo} ${p.name}`}
            onClick={() => goTo(i)}
            className={`size-2 rounded-full transition-colors duration-300 ${
              i === active ? "bg-neutral-800" : "bg-neutral-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
