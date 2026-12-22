export type Capability = {
  title: string;
  summary: string;
  stack: string[];
};

export const capabilities: Capability[] = [
  {
    title: "Interfaces",
    summary:
      "Design systems and product surfaces that are responsive, accessible and fast on the devices people actually own.",
    stack: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", "SASS"],
  },
  {
    title: "Mobile",
    summary:
      "Cross-platform apps shipped to both stores from one codebase, tested, and steady under real device limits.",
    stack: ["React Native", "Redux", "Jest", "RNTL", "Google Maps API"],
  },
  {
    title: "Backend",
    summary:
      "APIs, domain logic and messaging. Approval graphs, stock formulas and financial records that stay correct as they grow.",
    stack: ["Laravel", "Node.js", "Hono", "PostgreSQL", "RabbitMQ", "Socket.io"],
  },
  {
    title: "Worlds and tools",
    summary:
      "Agent pipelines, desktop apps, 3D scenes and games. The things that need an engineer who can also direct.",
    stack: ["AI agents", "Electron", "Three.js", "Blender", "Luau", "Remotion"],
  },
];
