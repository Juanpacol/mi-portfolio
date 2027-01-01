import { es, type Content } from "./content";

// Merge translated text over the Spanish base by index, so URLs and images live in one place.
const by = <T extends object>(base: T[], over: Record<string, unknown>[]): T[] =>
  base.map((b, i) => ({ ...b, ...over[i] }) as T);

export const en: Content = {
  siteMeta: {
    ...es.siteMeta,
    description:
      "Juan Pablo Botero's portfolio: AI engineering, intelligent agents and machine learning systems.",
  },
  hero: {
    ...es.hero,
    greeting: "Hi, I'm Juan Pablo",
    tagline: "AI Forward Deployed Engineer",
    claim: "I build AI agents for remote teams, from the problem to production.",
    availability: "Open to remote teams and one-off projects",
    education: "Computer Science · 8th semester · Politécnico Jaime Isaza Cadavid",
  },
  about: {
    ...es.about,
    headline: "I build AI systems",
    headlineMuted: "that reason, verify, and can be audited.",
    experience: { ...es.about.experience, label: "Work experience" },
    focus: { strong: "Clean code", muted: " and agent architecture" },
  },
  projects: by(es.projects, [
    {
      metric: "Cited evidence",
      metricLabel: "Every answer carries its source · Gemini + MCP",
      description:
        "AI agents that support clinical decisions and cite the evidence behind every answer.",
    },
    {
      metricLabel: "On GitHub · Top 100 at Meta's hackathon",
      description:
        "AI second opinion for brain tumors on MRI. Prototype, not a medical device.",
    },
    {
      metricLabel: "NASA Space Apps 2026 Medellín",
      description:
        "Crop-rotation decisions from NASA and USDA data, with the evidence behind every number.",
    },
    {
      metric: "Full-stack",
      metricLabel: "Catalog, cart and accounts",
      description:
        "Full-stack streetwear store with catalog, cart and accounts. Practice project.",
    },
  ]),
  techStack: [
    {
      label: "AI / ML",
      items: by(es.techStack[0].items, [
        { desc: "Main language for AI and backend" },
        { desc: "Models and neural networks" },
        { desc: "Agents and tools with LLMs" },
        { desc: "Agent orchestration" },
      ]),
    },
    {
      label: "Backend and data",
      items: by(es.techStack[1].items, [
        { desc: "Python APIs for models and agents" },
        { desc: "Fast, reliable services" },
        { desc: "JavaScript runtime for servers" },
        { desc: "Relational database" },
      ]),
    },
    {
      label: "Cloud and tools",
      items: by(es.techStack[2].items, [
        { desc: "Cloud infrastructure" },
        { desc: "Serverless, Cloud Run and IAM" },
        { desc: "Containers for isolated environments" },
        { desc: "Version control and collaboration" },
      ]),
    },
    {
      label: "Frontend",
      items: by(es.techStack[3].items, [
        { desc: "Typed JavaScript for safer code" },
        { desc: "Fast, interactive interfaces" },
        { desc: "React framework with routing and SSR" },
        { desc: "Utility-first styling" },
      ]),
    },
  ],
  certifications: by(es.certifications, [
    { date: "Apr 17, 2026 · valid until Apr 17, 2029" },
    { date: "Dec 2026 · valid until Jun 2027" },
  ]),
  events: by(es.events, [
    {
      badge: "🏆 Top 100",
      detail:
        "Ether: an AI second opinion for brain tumors on MRI scans (radiomics + EfficientNet), with safety checks and mandatory radiologist review. Prototype, not a medical device.",
      alt: "Ether screen: MRI viewer and panel with the prediction, confidence and safety checks",
    },
    {
      badge: "🛰 Top 9 · Team lead",
      detail: "TEA-8: crop-rotation decisions backed by real NASA and USDA data.",
      alt: "Juan Pablo at NASA Space Apps Challenge Medellín",
    },
    {
      badge: "🇨🇴 Recognition diploma",
      detail:
        "ML model that combines seismic activity and water indices to anticipate landslides in Medellín's most vulnerable districts. Includes a RAG chatbot and dashboard.",
      alt: "Juan Pablo receiving the recognition diploma at Colombia 5.0",
    },
  ]),
  services: {
    ...es.services,
    eyebrow: "Services",
    title: "How I can help",
    items: by(es.services.items, [
      {
        name: "Your complete digital product",
        desc: "Web or app with a database and admin panel, in the cloud.",
        detail: "I design and build the product end to end, deployed and ready to use.",
        includes: [
          "Interface and user experience design",
          "Backend and database",
          "Admin panel to manage content",
          "Cloud deployment and documentation",
        ],
        idealFor: "Businesses and founders who need their first web app without building a team.",
      },
      {
        name: "AI for your business",
        desc: "AI assistants and automations.",
        detail: "I put AI to work in your processes, with results you can verify.",
        includes: [
          "Agents that reason and use tools",
          "Assistants that answer from your data and cite the source",
          "Flows that classify, prioritize and route manual work",
          "A system that says when it's unsure instead of making things up",
        ],
        idealFor: "Teams with repetitive tasks or scattered information who want to save time.",
      },
      {
        name: "Cloud and infrastructure",
        desc: "I deploy and organize your system on AWS or GCP.",
        detail: "I take your system to production in a stable, orderly way.",
        includes: [
          "Container-based deployment",
          "AWS or GCP configuration",
          "Deployment best practices",
          "Documentation so your team can maintain it",
        ],
        idealFor: "Projects that already work locally and need to go to production without headaches.",
        examples: es.services.items[2].examples.map((e) =>
          e.label === "TEA-8 en Cloud Run" ? { ...e, label: "TEA-8 on Cloud Run" } : e,
        ),
      },
      {
        name: "Prototypes ready to show",
        desc: "From idea to working demo, to validate before over-investing.",
        detail: "A working, well-designed version to test your idea before building it in full.",
        includes: [
          "A working, clickable demo",
          "Polished design for presenting it",
          "Realistic sample data",
          "A roadmap to turn it into a product",
        ],
        idealFor: "Ideas you want to validate with customers or investors before building them fully.",
      },
    ]),
    processEyebrow: "How I work",
    processTitle: "Three steps",
    processTitleMuted: "and you always know where your project stands.",
    process: by(es.services.process, [
      { name: "We talk", desc: "I understand your problem and we agree the scope in writing before starting." },
      { name: "Prototype", desc: "I show you a quick demo to validate the idea." },
      { name: "Delivery", desc: "A verified system, ready to use." },
    ]),
  },
  caseStudy: {
    ...es.caseStudy,
    eyebrow: "Featured case",
    labels: {
      problem: "The problem",
      solution: "The solution",
      result: "The result",
      role: "My role",
      why: "Why it matters to you",
    },
    title: "Automating citizen request handling with AI",
    chips: ["OmegaHack 2026", "Medellín City Hall", "24 hours", "Team of 6", "🥇 1st place"],
    photoAlt: "Juan Pablo with the first-place trophy at OmegaHack 2026",
    problem:
      "City halls receive petitions, complaints, claims and suggestions (PQRSD). Sorting them and sending each to the right department by hand is slow and costly.",
    steps: [
      { name: "Classify", desc: "An AI agent understands each request and classifies it." },
      { name: "Prioritize", desc: "It applies the legal response deadlines." },
      { name: "Route", desc: "It sends it to the right department with a structured summary." },
    ],
    result:
      "1st place at the event and recognition from Politécnico JIC. A working prototype built in 24 hours, not a production system.",
    role: "AI and backend: I designed the architecture and built the Rust backend and the AI agents.",
    why: "It runs on models hosted on your own infrastructure: no paying for external AI APIs, and your data stays under your control.",
    cta: "Have a similar process? Let's talk",
  },
  ui: {
    hero: { cta: "Let's talk", projects: "See projects", cv: "Download CV", avatarAlt: "Juan Pablo's avatar" },
    services: { includes: "Includes", idealFor: "Ideal for: ", examples: "Examples", cta: "Tell me about your project" },
    achievements: { eyebrow: "Achievements", title: "Certifications and events" },
    video: {
      eyebrow: "Video",
      title: "Video editing",
      name: "Vapor: coffee spot",
      description: "Practice project for a fictional coffee brand: cut-out collage, split panels, transitions, sound design and cuts timed to music. Paintings and music belong to their authors.",
      reze: {
        name: "Reze: manga fan edit (study)",
        description: "Personal study, not client work. A 12-second manga-style edit cut to the beat: panel layouts, halftone color, blink and hair motion made from still drawings, and audio mix, built with code and AI assistance. Reze is from Chainsaw Man by Tatsuki Fujimoto; artwork, music and voice belong to their authors. Style based on a fan MV by Kyrowl Studio.",
      },
    },
    projects: { eyebrow: "Work", title: "AI projects", all: "See all", demo: "View demo", code: "Code", shotOf: "Screenshot of", goTo: "Go to" },
    tech: { eyebrow: "Tech stack", title: "What I use" },
    footer: { title: "Let's talk", line: "I like building useful AI systems." },
    dock: { top: "Home", proyectos: "Projects", about: "Experience", contact: "Contact" },
  },
};
