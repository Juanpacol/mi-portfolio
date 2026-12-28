import {
  siClaude,
  siDocker,
  siFastapi,
  siGooglecloud,
  siLanggraph,
  siPostgresql,
  siRust,
  siGithub,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siPytorch,
  siReact,
  siTailwindcss,
  siTypescript,
} from "simple-icons";

const icons: Record<string, { path: string; hex: string }> = {
  Python: siPython,
  PyTorch: siPytorch,
  Claude: siClaude,
  TypeScript: siTypescript,
  React: siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs,
  Docker: siDocker,
  FastAPI: siFastapi,
  "Google Cloud": siGooglecloud,
  LangGraph: siLanggraph,
  PostgreSQL: siPostgresql,
  Rust: siRust,
  "Git & GitHub": siGithub,
};

// simple-icons ya no incluye AWS: se dibuja el texto sobre el naranja de la marca.
export function TechIcon({ name, size = "size-11" }: { name: string; size?: string }) {
  const icon = icons[name];
  if (!icon) {
    return (
      <span
        className={`${size} flex shrink-0 items-center justify-center rounded-xl bg-[#ff9900] text-[11px] font-bold text-[#111]`}
        title={name}
      >
        {name === "AWS" ? "aws" : name.slice(0, 2)}
      </span>
    );
  }
  return (
    <span
      className={`${size} flex shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/5`}
      title={name}
    >
      <svg viewBox="0 0 24 24" className="size-6" fill={`#${icon.hex}`} role="img" aria-label={name}>
        <path d={icon.path} />
      </svg>
    </span>
  );
}
