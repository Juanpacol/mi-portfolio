"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useContent } from "@/lib/i18n";
import { TechIcon } from "@/components/ui/TechIcon";
import { FadeIn } from "@/components/ui/FadeIn";

const card = "rounded-[32px] bg-neutral-100 p-8 overflow-hidden";

function Experience() {
  const { label, roles } = useContent().about.experience;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 3500);
    return () => clearInterval(t);
  }, [paused, roles.length]);
  const role = roles[i];
  return (
    <div
      className="flex h-full flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span className="text-sm text-neutral-500">{label}</span>
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: [0.44, 0, 0.56, 1] }}
          className="flex flex-1 items-center py-6"
        >
          <h3 className="text-4xl font-semibold leading-tight tracking-tight">
            {role.title} <span className="text-neutral-500">@ {role.company}</span>
          </h3>
        </motion.div>
      </AnimatePresence>
      <div className="flex justify-center gap-2">
        {roles.map((r, k) => (
          <button
            key={r.company}
            aria-label={`${r.title} @ ${r.company}`}
            onClick={() => setI(k)}
            className={`size-2 rounded-full transition-colors duration-300 ${
              k === i ? "bg-neutral-800" : "bg-neutral-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function About() {
  const { about, techStack, ui } = useContent();
  const tools = techStack.flatMap((g) => g.items);
  return (
    <section id="about" className="px-6 py-16">
      <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-5">
        <FadeIn distance={48} className={`${card} flex min-h-[420px] flex-col justify-between gap-8 md:col-span-2 md:row-span-2`}>
          <h2 className="text-4xl font-semibold leading-tight tracking-tight">
            <span className="text-neutral-950">{about.headline}</span>{" "}
            <span className="text-neutral-500">{about.headlineMuted}</span>
          </h2>
          <img
            src="/juan.png"
            alt={ui.about.photoAlt}
            className="mx-auto size-44 rounded-3xl object-cover shadow-sm"
          />
        </FadeIn>

        <FadeIn distance={48} delay={0.08} className={`${card} md:col-span-3`}>
          <Experience />
        </FadeIn>

        <FadeIn distance={48} delay={0.08} className={`${card} flex flex-col justify-between gap-12 px-0 md:col-span-3`}>
          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <div className="marquee flex w-max gap-3">
              {[...tools, ...tools].map((t, k) => (
                <TechIcon key={k} name={t.name} />
              ))}
            </div>
          </div>
          <p className="px-8 text-2xl font-semibold leading-snug tracking-tight">
            <span className="text-neutral-950">{about.focus.strong}</span>
            <span className="text-neutral-500">{about.focus.muted}</span>
          </p>
        </FadeIn>

      </div>
    </section>
  );
}
