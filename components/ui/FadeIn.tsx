"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

// Framer original: opacity 0.001 -> 1, translateY 16px (texto) o 48px (tarjetas), ease-out.
export function FadeIn({
  children,
  delay = 0,
  className = "",
  distance = 16,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  distance?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.001, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.44, 0, 0.56, 1] }}
    >
      {children}
    </motion.div>
  );
}
