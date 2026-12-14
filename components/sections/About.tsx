"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useContent } from "@/lib/i18n";
import { TechIcon } from "@/components/ui/TechIcon";
import { FadeIn } from "@/components/ui/FadeIn";

const card = "rounded-[32px] bg-neutral-100 p-8 overflow-hidden";

function Rotator({ items }: { items: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 2200);
    return () => clearInterval(t);
  }, [items.length]);
  return (
    <div className="h-12 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.p
          key={i}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="text-4xl font-semibold tracking-tight text-neutral-950"
        >
          {items[i]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

const tokenRe = /(\bdef\b|\bwhile\b|\breturn\b|\b\w+(?=\()|\+ \w+$)/;

function Token({ text }: { text: string }) {
  if (/^(def|while|return)$/.test(text)) return <span className="text-violet-600">{text}</span>;
  if (text.startsWith("+ "))
    return (
      <span className="rounded bg-emerald-100 px-1 font-semibold text-emerald-700">{text}</span>
    );
  if (/^\w+$/.test(text)) return <span className="text-blue-600">{text}</span>;
  return <>{text}</>;
}

function CodeWindow({ code }: { code: string }) {
  const filename = `${code.match(/def (\w+)/)?.[1] ?? "code"}.py`;
  return (
    <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
      <div className="flex items-center gap-1.5 border-b border-neutral-100 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-red-400/80" />
        <span className="size-2.5 rounded-full bg-yellow-400/80" />
        <span className="size-2.5 rounded-full bg-green-400/80" />
        <span className="ml-3 font-mono text-xs text-neutral-400">{filename}</span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-neutral-700">
        {code.split("\n").map((line, i) => (
          <div key={i}>
            {line.split(tokenRe).map((part, k) => (
              <Token key={k} text={part} />
            ))}
          </div>
        ))}
      </pre>
    </div>
  );
}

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

        <FadeIn distance={48} delay={0.16} className={`${card} md:col-span-3`}>
          <span className="text-xs font-medium uppercase tracking-widest text-neutral-500">
            {about.inspires.label}
          </span>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight">
            <span className="text-neutral-950">{about.inspires.strong}</span>
            <span className="text-neutral-500">{about.inspires.muted}</span>
          </h3>
          <CodeWindow code={about.code} />
        </FadeIn>

        <FadeIn distance={48} delay={0.08} className={`${card} flex flex-col justify-between gap-12 px-0 md:col-span-2`}>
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

        <FadeIn distance={48} delay={0.16} className={`${card} md:col-span-3`}>
          <p className="mb-3 text-sm text-neutral-500">{ui.about.alsoLike}</p>
          <Rotator items={about.alsoLike} />
        </FadeIn>
      </div>
    </section>
  );
}
