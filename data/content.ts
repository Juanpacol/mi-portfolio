import type { Video } from "@/components/ui/ProjectVideo";
export const siteMeta = {
  name: "Juan Pablo Botero",
  title: "Juan Pablo Botero — AI Forward Deployed Engineer",
  description:
    "Portfolio de Juan Pablo Botero: ingeniería de IA, agentes inteligentes y sistemas de machine learning.",
};

export const hero = {
  greeting: "Hola, soy Juan Pablo",
  wave: "👋",
  tagline: "AI Forward Deployed Engineer",
  claim: "Construyo agentes de IA para equipos remotos, del problema a producción.",
  availability: "Abierto a equipos remotos y proyectos puntuales",
  education: "Ingeniería Informática · 8.º semestre · Politécnico Jaime Isaza Cadavid",
  location: "Medellín, Colombia",
  initials: "JP",
};

export const email = "juanpabloboteroespinosa@gmail.com";

export const socials = [
  { label: "GitHub", href: "https://github.com/Juanpacol" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/juan-pablo-botero-442580257/",
  },
  { label: "Instagram", href: "https://www.instagram.com/itsjuanwoo/" },
];

export const about = {
  headline: "Construyo sistemas de IA",
  headlineMuted: "que razonan, verifican y se pueden auditar.",
  experience: {
    label: "Experiencia laboral",
    roles: [
      { title: "AI Research Engineer", company: "Politécnico JIC" },
      { title: "AI Native Developer", company: "Aztia" },
      { title: "Data Sport Operator", company: "Genius Sports" },
    ],
  },
  focus: { strong: "Código limpio", muted: " y arquitectura de agentes" },
};

const sephirothVideo: Video = { src: "/proyectos/sephiroth-demo.mp4", poster: "/proyectos/sephiroth-demo.jpg" };

export type Project = {
  name: string;
  description: string;
  stack: string[];
  metric: string;
  metricLabel: string;
  href: string;
  demo?: string;
  image?: string;
  video?: Video;
  gradient: string;
};

export const projects: Project[] = [
  {
    name: "SEPHIROTH",
    metric: "Evidencia citada",
    metricLabel: "Cada respuesta trae su fuente · Gemini + MCP",
    stack: ["Python", "FastAPI", "Gemini", "MCP", "PostgreSQL"],
    description:
      "Agentes de IA que apoyan decisiones clínicas y citan la evidencia de cada respuesta.",
    href: "https://github.com/Juanpacol/SEPHIROTH",
    demo: "https://sephiroth-beta.vercel.app",
    image: "/proyectos/sephiroth.jpg",
    video: sephirothVideo,
    gradient: "from-violet-500 to-indigo-600",
  },
  {
    name: "Ether",
    metric: "46★",
    metricLabel: "En GitHub · Top 100 hackathon de Meta",
    stack: ["FastAPI", "Next.js", "EfficientNet", "PostgreSQL", "Cloud Run"],
    description:
      "Segunda opinión con IA para tumores cerebrales en MRI. Prototipo, no es un dispositivo médico.",
    href: "https://github.com/Juanpacol/Ether",
    demo: "https://ether-self-five.vercel.app",
    image: "/proyectos/ether.jpg",
    video: { src: "/proyectos/ether-demo.mp4", poster: "/proyectos/ether-demo.jpg" },
    gradient: "from-sky-500 to-blue-600",
  },
  {
    name: "TEA-8",
    metric: "Top 9",
    metricLabel: "NASA Space Apps 2026 Medellín",
    stack: ["Python", "React", "TypeScript", "Cloud Run"],
    description:
      "Rotación de cultivos decidida con datos de NASA y USDA, con la evidencia de cada cifra.",
    href: "https://github.com/Juanpacol/TEA-8",
    demo: "https://tea-8.vercel.app",
    image: "/proyectos/tea8.jpg",
    video: { src: "/proyectos/tea8-demo.mp4", poster: "/proyectos/tea8-demo.jpg" },
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    name: "LikeJennie",
    metric: "Full-stack",
    metricLabel: "Catálogo, carrito y cuentas",
    stack: ["React", "Node.js", "Prisma", "Supabase"],
    description:
      "Tienda de streetwear full-stack con catálogo, carrito y cuentas. Proyecto de práctica.",
    href: "https://github.com/Juanpacol/LikeJennie-",
    demo: "https://like-jennie-seven.vercel.app",
    image: "/proyectos/likejennie.jpg",
    video: { src: "/proyectos/likejennie-demo.mp4", poster: "/proyectos/likejennie-demo.jpg" },
    gradient: "from-red-500 to-rose-600",
  },
];

export const techStack: { label: string; items: { name: string; desc: string; color: string }[] }[] = [
  {
    label: "IA / ML",
    items: [
      { name: "Python", desc: "Lenguaje principal para IA y backend", color: "#3776ab" },
      { name: "PyTorch", desc: "Modelos y redes neuronales", color: "#ee4c2c" },
      { name: "Claude", desc: "Agentes y herramientas con LLMs", color: "#d97757" },
      { name: "LangGraph", desc: "Orquestación de agentes", color: "#1c3c3c" },
    ],
  },
  {
    label: "Backend y datos",
    items: [
      { name: "FastAPI", desc: "APIs en Python para modelos y agentes", color: "#009688" },
      { name: "Rust", desc: "Servicios rápidos y confiables", color: "#111111" },
      { name: "Node.js", desc: "Runtime de JavaScript para servidores", color: "#5fa04e" },
      { name: "PostgreSQL", desc: "Base de datos relacional", color: "#4169e1" },
    ],
  },
  {
    label: "Nube y herramientas",
    items: [
      { name: "AWS", desc: "Infraestructura en la nube", color: "#ff9900" },
      { name: "Google Cloud", desc: "Serverless, Cloud Run e IAM", color: "#4285f4" },
      { name: "Docker", desc: "Contenedores para entornos aislados", color: "#2496ed" },
      { name: "Git & GitHub", desc: "Control de versiones y colaboración", color: "#24292f" },
    ],
  },
  {
    label: "Frontend",
    items: [
      { name: "TypeScript", desc: "JavaScript tipado para código más seguro", color: "#3178c6" },
      { name: "React", desc: "Interfaces rápidas e interactivas", color: "#149eca" },
      { name: "Next.js", desc: "Framework de React con routing y SSR", color: "#111111" },
      { name: "Tailwind CSS", desc: "Estilos utilitarios", color: "#0ea5b7" },
    ],
  },
];

export const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "17 abr 2026 · vigente hasta 17 abr 2029",
    mark: "aws",
    color: "#ff9900",
    image: "/certificaciones/aws-cloud-practitioner.png",
    href: "https://www.credly.com/badges/7fea73e0-49ba-4cf0-b262-df70297b389b",
  },
  {
    name: "Claude Partner Badge: Claude Code",
    issuer: "Anthropic",
    date: "Dic 2026 · vigente hasta Jun 2027",
    mark: "claude",
    color: "#d97757",
    image: "/certificaciones/claude-partner-badge.png",
    href: "https://www.credly.com/badges/e9cb8a72-0d34-4c19-a856-f8da6b5503ba",
  },
];
export const certificationsHref =
  "https://www.linkedin.com/in/juan-pablo-botero-442580257/details/certifications/";

export const events = [
  {
    badge: "🏆 Top 100",
    name: "Meta Hackathon 2026",
    detail:
      "Ether: segunda opinión con IA para tumores cerebrales en resonancias magnéticas (radiomics + EfficientNet), con controles de seguridad y revisión obligatoria de un radiólogo. Prototipo, no es un dispositivo médico.",
    photo: "/logros/meta-ether.jpg",
    alt: "Pantalla de Ether: visor de resonancia y panel con la predicción, la confianza y los controles de seguridad",
    href: "https://ether-self-five.vercel.app",
    wide: true,
  },
  {
    badge: "🛰 Top 9 · Líder de equipo",
    name: "NASA Space Apps 2026 · Medellín",
    detail:
      "TEA-8: decisiones de rotación de cultivos respaldadas con datos reales de NASA y USDA.",
    photo: "/logros/tile-nasa.webp",
    alt: "Juan Pablo en NASA Space Apps Challenge Medellín",
    href: "https://github.com/Juanpacol/TEA-8",
  },
  {
    badge: "🇨🇴 Diploma de reconocimiento",
    name: "Colombia 5.0 · Antioquia 2026",
    detail:
      "Modelo de ML que cruza actividad sísmica e índices de agua para anticipar deslizamientos en las comunas más vulnerables de Medellín. Incluye chatbot RAG y dashboard.",
    photo: "/logros/tile-colombia50.webp",
    alt: "Juan Pablo recibiendo el diploma de reconocimiento en Colombia 5.0",
  },
];

export const services = {
  eyebrow: "Servicios",
  title: "Cómo puedo ayudarte",
  items: [
    {
      icon: "app",
      name: "Tu producto digital completo",
      desc: "Web o app con base de datos y panel, en la nube.",
      detail: "Diseño y construyo el producto de punta a punta, desplegado y listo para usar.",
      includes: [
        "Diseño de la interfaz y la experiencia de usuario",
        "Backend y base de datos",
        "Panel para administrar el contenido",
        "Despliegue en la nube y documentación",
      ],
      idealFor: "Negocios y emprendedores que necesitan su primera web o app sin armar un equipo.",
      examples: [
        { label: "LikeJennie", href: "https://like-jennie-seven.vercel.app" },
        { label: "SEPHIROTH", href: "https://sephiroth-beta.vercel.app" },
        { label: "TEA-8", href: "https://tea-8.vercel.app" },
      ],
    },
    {
      icon: "ai",
      name: "IA para tu negocio",
      video: sephirothVideo,
      desc: "Asistentes y automatizaciones con IA.",
      detail: "Pongo la IA a trabajar en tus procesos, con resultados que se pueden verificar.",
      includes: [
        "Agentes que razonan y usan herramientas",
        "Asistentes que responden con tus datos y citan la fuente",
        "Flujos que clasifican, priorizan y enrutan trabajo manual",
        "Un sistema que avisa cuando no está seguro, en vez de inventar",
      ],
      idealFor: "Equipos con tareas repetitivas o mucha información dispersa que quieren ahorrar tiempo.",
      examples: [
        { label: "SEPHIROTH", href: "https://sephiroth-beta.vercel.app" },
        { label: "TEA-8", href: "https://tea-8.vercel.app" },
        { label: "Ether", href: "https://ether-self-five.vercel.app" },
      ],
    },
    {
      icon: "cloud",
      name: "Nube e infraestructura",
      desc: "Monto y ordeno tu sistema en AWS o GCP.",
      detail: "Llevo tu sistema a producción de forma estable y ordenada.",
      includes: [
        "Despliegue con contenedores",
        "Configuración en AWS o GCP",
        "Buenas prácticas de despliegue",
        "Documentación para que tu equipo lo mantenga",
      ],
      idealFor: "Proyectos que ya funcionan en local y necesitan salir a producción sin dolores de cabeza.",
      examples: [
        {
          label: "AWS Certified Cloud Practitioner",
          href: "https://www.credly.com/badges/7fea73e0-49ba-4cf0-b262-df70297b389b",
        },
        { label: "TEA-8 en Cloud Run", href: "https://tea-8.vercel.app" },
      ],
    },
    {
      icon: "rocket",
      name: "Prototipos listos para mostrar",
      desc: "De la idea a una demo funcional, para validar antes de invertir de más.",
      detail: "Una versión funcional y bien diseñada para probar tu idea antes de construirla completa.",
      includes: [
        "Una demo funcional y navegable",
        "Diseño cuidado para presentarla",
        "Datos de ejemplo realistas",
        "Hoja de ruta para llevarla a producto",
      ],
      idealFor: "Ideas que quieres validar con clientes o inversionistas antes de construirlas completas.",
      examples: [
        { label: "Ether", href: "https://ether-self-five.vercel.app" },
        { label: "TEA-8", href: "https://tea-8.vercel.app" },
        { label: "SEPHIROTH", href: "https://sephiroth-beta.vercel.app" },
        { label: "LikeJennie", href: "https://like-jennie-seven.vercel.app" },
      ],
    },
  ],
  process: [
    { step: "1", name: "Hablamos", desc: "Entiendo tu problema y dejamos alcance y acuerdo por escrito antes de empezar." },
    { step: "2", name: "Prototipo", desc: "Te muestro una demo rápida para validar la idea." },
    { step: "3", name: "Entrega", desc: "Un sistema verificado, listo para usar." },
  ],
  processEyebrow: "Cómo trabajo",
  processTitle: "Tres pasos",
  processTitleMuted: "y sabes exactamente en qué va tu proyecto.",
};

export const caseStudy = {
  eyebrow: "Caso destacado",
  labels: { problem: "El problema", solution: "La solución", result: "El resultado", role: "Mi rol", why: "Por qué te importa" },
  title: "Automatizar la atención de solicitudes ciudadanas con IA",
  chips: ["OmegaHack 2026", "Alcaldía de Medellín", "24 horas", "Equipo de 6", "🥇 1.er lugar"],
  photo: "/logros/tile-omegahack.webp",
  photoAlt: "Juan Pablo con el trofeo de primer lugar en OmegaHack 2026",
  problem:
    "Las alcaldías reciben peticiones, quejas, reclamos y sugerencias (PQRSD). Clasificarlas y enviarlas a la dependencia correcta a mano es lento y costoso.",
  steps: [
    { name: "Clasifica", desc: "Un agente de IA entiende cada solicitud y la clasifica." },
    { name: "Prioriza", desc: "Aplica los plazos legales de respuesta." },
    { name: "Enruta", desc: "La envía a la dependencia correcta con un resumen estructurado." },
  ],
  result:
    "1.er lugar en el evento y reconocimiento del Politécnico JIC. Es un prototipo funcional construido en 24 horas, no un sistema en producción.",
  role: "IA y backend: diseñé la arquitectura, construí el backend en Rust y los agentes de IA.",
  why: "Funciona con modelos que corren en tu propia infraestructura: sin pagar APIs de IA externas y con los datos bajo tu control.",
  stack: ["Rust", "Next.js", "PostgreSQL", "Redis", "Docker", "Ollama", "LangGraph"],
  cta: "¿Tienes un proceso parecido? Hablemos",
};

export const ui = {
  hero: { cta: "Hablemos", projects: "Ver proyectos", cv: "Descargar CV (inglés)", avatarAlt: "Avatar de Juan Pablo" },
  services: { includes: "Incluye", idealFor: "Ideal para: ", examples: "Ejemplos", cta: "Cuéntame tu proyecto" },
  achievements: { eyebrow: "Logros", title: "Certificaciones y eventos" },
  video: {
    eyebrow: "Video",
    title: "Edición de video",
    name: "Vapor: spot de café",
    description: "Proyecto de práctica para una marca de café ficticia: collage de recortes, paneles, transiciones, diseño de sonido y cortes al ritmo. Las pinturas y la música son de sus autores.",
    reze: {
      name: "Reze: fan edit de manga",
      description: "Estudio personal, no es trabajo para un cliente. Edición de 12 s estilo manga cortada al ritmo: viñetas, color de semitono, parpadeo y pelo animados sobre dibujos fijos y mezcla de audio, hecha con código y ayuda de IA. Reze es de Chainsaw Man, de Tatsuki Fujimoto; dibujos, música y voz son de sus autores. Estilo basado en un video de Kyrowl Studio.",
    },
  },
  projects: { eyebrow: "Experiencia", title: "Proyectos de IA", all: "Ver todos", demo: "Ver demo", code: "Código", shotOf: "Captura de", goTo: "Ir a" },
  tech: { eyebrow: "Tech stack", title: "Lo que uso" },
  footer: { title: "Hablemos", line: "Me gusta construir sistemas de IA útiles." },
  dock: { top: "Inicio", proyectos: "Proyectos", about: "Experiencia", contact: "Contacto" },
};

export const es = {
  siteMeta, hero, about, projects, techStack, certifications, events, services, caseStudy, ui,
};
export type Content = typeof es;
