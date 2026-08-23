export type Capability = {
  title: string;
  summary: string;
  stack: string[];
};

export const capabilities: Capability[] = [
  {
    title: "Interface Engineering",
    summary:
      "Design systems and product surfaces built to a spec, not to a guess. Responsive by construction, accessible by default, fast on the devices people actually own.",
    stack: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", "SASS"],
  },
  {
    title: "Mobile Product",
    summary:
      "Cross-platform applications shipped to both stores from one codebase, with state management and native integrations that keep the app responsive under real load.",
    stack: ["React Native", "Redux", "Jest", "RNTL", "Google Maps API"],
  },
  {
    title: "Backend & Systems",
    summary:
      "APIs, domain logic and messaging infrastructure. Complex business rules — approval graphs, stock formulas, financial records — modelled so they stay correct as they grow.",
    stack: ["Laravel", "Node.js", "PostgreSQL", "RabbitMQ", "Socket.io"],
  },
];

export type StackItem = {
  name: string;
  icon: string;
  years: string;
};

export const stack: StackItem[] = [
  { name: "React", icon: "/assets/code-lang-icon/react.svg", years: "4" },
  { name: "Vue", icon: "/assets/code-lang-icon/vue.svg", years: "4" },
  { name: "JavaScript", icon: "/assets/code-lang-icon/js.svg", years: "6" },
  { name: "HTML", icon: "/assets/code-lang-icon/html.svg", years: "6" },
  { name: "CSS", icon: "/assets/code-lang-icon/css.svg", years: "6" },
  { name: "Laravel", icon: "/assets/code-lang-icon/laravel.svg", years: "4" },
  { name: "Node.js", icon: "/assets/code-lang-icon/node.svg", years: "3" },
  { name: "SASS", icon: "/assets/code-lang-icon/sass.svg", years: "3" },
];
