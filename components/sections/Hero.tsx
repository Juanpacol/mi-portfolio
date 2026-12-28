"use client";

import { motion } from "framer-motion";
import { email, socials } from "@/data/content";
import { useContent } from "@/lib/i18n";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/Icons";

const icons: Record<string, React.ReactNode> = {
  GitHub: <GitHubIcon />,
  LinkedIn: <LinkedInIcon />,
  Instagram: <InstagramIcon />,
};

export function Hero() {
  const { hero, ui } = useContent();
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col items-center gap-8"
      >
        <div className="relative">
          <div className="size-28 overflow-hidden rounded-[28px] bg-neutral-100">
            <img src="/avatar.svg" alt={ui.hero.avatarAlt} className="size-full object-cover" />
          </div>
          <span className="absolute -bottom-1 -right-1 size-4 rounded-full border-[3px] border-white bg-green-500" />
        </div>
        <h1 className="text-5xl font-semibold leading-[1.1] tracking-tight text-neutral-950 sm:text-6xl">
          {hero.greeting}{" "}
          <motion.span
            className="inline-block origin-[70%_70%]"
            animate={{ rotate: [0, 20, -10, 20, 0] }}
            transition={{ duration: 1.4, delay: 0.6, ease: "easeInOut" }}
          >
            {hero.wave}
          </motion.span>
          <br />
          <span className="text-neutral-500">{hero.tagline}</span>
        </h1>
        <p className="-mt-2 max-w-xl text-xl leading-relaxed text-neutral-500">{hero.claim}</p>
        <p className="text-base text-neutral-800">
          {hero.education} <span className="text-neutral-400">|</span> {hero.location}
        </p>
        <p className="flex items-center gap-2 text-sm text-neutral-500">
          <span className="size-2 rounded-full bg-green-500" />
          {hero.availability}
        </p>
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${email}`}
            className="rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-85"
          >
            {ui.hero.cta}
          </a>
          <a
            href="#proyectos"
            className="rounded-full bg-neutral-100 px-6 py-3 text-sm font-medium text-neutral-900 transition-colors duration-200 hover:bg-neutral-200"
          >
            {ui.hero.projects}
          </a>
          <a
            href="/cv/CV_Juan_Pablo_Botero_EN.pdf"
            download
            className="rounded-full bg-neutral-100 px-6 py-3 text-sm font-medium text-neutral-900 transition-colors duration-200 hover:bg-neutral-200"
          >
            {ui.hero.cv}
          </a>
        </div>
        <div className="flex items-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="transition-transform hover:scale-110"
            >
              {icons[s.label]}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
