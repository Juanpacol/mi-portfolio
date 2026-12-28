"use client";

import { useEffect, useState } from "react";
import { FileText, Folder, Home, Mail } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { email } from "@/data/content";
import { useContent } from "@/lib/i18n";

const items = [
  { id: "top", Icon: Home },
  { id: "proyectos", Icon: Folder },
  { id: "about", Icon: FileText },
];

// Framer original: sin escala al hover; icono cambia de color (0.2s), tooltip arriba,
// punto indicador bajo la sección activa y el dock se oculta al llegar al footer.
export function Dock() {
  const { ui } = useContent();
  const [active, setActive] = useState("top");
  const [hover, setHover] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.4;
      let current = "top";
      let best = -1;
      for (const { id } of items) {
        const el = document.getElementById(id);
        const top = el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
        if (top <= y && top > best) {
          best = top;
          current = id;
        }
      }
      setActive(current);
      const nearEnd =
        window.scrollY + window.innerHeight >= document.body.scrollHeight - 120;
      setHidden(nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: 80, opacity: 0.001 }}
      animate={hidden ? { y: 100, opacity: 0.001 } : { y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.44, 0, 0.56, 1] }}
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-[28px] border border-neutral-200 bg-white/80 p-2 shadow-xl backdrop-blur-xl"
    >
      {items.map(({ id, Icon }) => {
        const label = ui.dock[id as keyof typeof ui.dock];
        const isActive = active === id;
        return (
          <div key={id} className="relative">
            <AnimatePresence>
              {hover === id && (
                <motion.span
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-neutral-100 px-2.5 py-1 text-xs text-neutral-700 shadow-sm"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>
            <a
              href={`#${id}`}
              aria-label={label}
              onMouseEnter={() => setHover(id)}
              onMouseLeave={() => setHover(null)}
              className={`flex size-14 items-center justify-center rounded-2xl border border-neutral-200 bg-white transition-colors duration-200 ease-[cubic-bezier(0.44,0,0.56,1)] ${
                isActive ? "text-blue-600" : "text-neutral-400 hover:text-neutral-800"
              }`}
            >
              <Icon className="size-6" />
            </a>
            {isActive && (
              <motion.span
                layoutId="dock-dot"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="absolute -bottom-1.5 left-1/2 size-[3px] -translate-x-1/2 rounded-full bg-neutral-900"
              />
            )}
          </div>
        );
      })}
      <span className="mx-1 h-10 w-px bg-neutral-200" />
      <a
        href={`mailto:${email}`}
        aria-label={ui.dock.contact}
        className="flex size-14 items-center justify-center rounded-2xl bg-blue-600 text-white transition-opacity duration-200 hover:opacity-90"
      >
        <Mail className="size-6" />
      </a>
    </motion.nav>
  );
}
