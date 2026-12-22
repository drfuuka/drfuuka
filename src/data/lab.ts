export type Experiment = {
  name: string;
  line: string;
  description: string;
  stack: string[];
  year: string;
};

export const experiments: Experiment[] = [
  {
    name: "KODA",
    line: "AI employees for a codebase",
    description:
      "Hire an agent, give it a job description and a schedule. It works overnight in its own git worktree, runs the repo's checks, and leaves a draft pull request with a morning standup report. It never merges on its own.",
    stack: ["Bun", "TypeScript", "SQLite", "React"],
    year: "2026",
  },
  {
    name: "joob",
    line: "Every job board, one search",
    description:
      "Eight source adapters pull jobs, internships and freelance gigs into one schema, remove the duplicates and expire the dead ones, so a listing you see is a listing you can still apply for.",
    stack: ["Node.js", "PostgreSQL", "pg-boss", "Vitest"],
    year: "2026",
  },
  {
    name: "Dragon Raid",
    line: "Flight that feels like weight",
    description:
      "A Roblox prototype about hatching dragons and flying them into raids. Most of the work went into take-off, landing and wing motion, because a dragon that floats is just a drone.",
    stack: ["Luau", "Rojo", "Roblox"],
    year: "2026",
  },
];
