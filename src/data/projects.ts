export type Gallery = {
  url: string;
  title: string;
  description?: string;
  width: number;
  height: number;
};

export type Fact = { value: string; label: string };

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  role: string;
  company: string;
  period: string;
  year: string;
  /** Which part of the home page tells this story. */
  group: "own" | "client" | "archive";
  /** Colours of the case study page. */
  theme: { background: string; text: string; accent: string };
  facts?: Fact[];
  notes?: { title: string; body: string }[];
  galleries: Gallery[];
  stack: string[];
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    id: "doctor-ground",
    name: "Doctor Ground",
    tagline: "One sentence in, one 3D film out",
    description:
      "A local film studio for making animated 3D shorts. You type one sentence. An AI agent finds the story, checks the facts, writes the script, builds the world and moves the cast, and you approve or change every step in an editor. It runs on your own computer. It grew out of making the DoctorTale films by hand, and The Last Song at Platform 9 was made on its engine.",
    role: "Founder & engineer",
    company: "Independent",
    period: "Dec 2026 to now",
    year: "2026",
    group: "own",
    theme: { background: "#17111F", text: "#FFFFFF", accent: "#FFC629" },
    facts: [
      { value: "518", label: "commits since 8 December 2026" },
      { value: "207", label: "test files" },
      { value: "12", label: "pipeline steps, from story to MP4" },
    ],
    notes: [
      {
        title: "What I built",
        body: "The local TypeScript server, the agent pipeline, the React editor, the desktop app, the signed offline licences, the account service and the website.",
      },
      {
        title: "What it stands on",
        body: "The film engine started as a third-party core. I pinned it with checksums and parity tests first, then extended it. Every change is written down and tested: a second visual style, a voice for each character, action effects, faster builds.",
      },
      {
        title: "The rule I kept",
        body: "The agent never approves anything for you. Every fact has a source, every draft waits for a yes, and a progress bar only moves while something is really running.",
      },
    ],
    galleries: [
      { title: "The editor", description: "Moments, words, camera and voice on one timeline, with every camera move editable by hand.", url: "/media/studio/ui-editor.webp", width: 2400, height: 1500 },
      { title: "The plan", description: "The whole film as rough drawings, approved before anything expensive is built.", url: "/media/studio/ui-plan.webp", width: 2400, height: 1500 },
      { title: "Pictures", description: "Reference pictures for every place, person and object, each one checked.", url: "/media/studio/ui-pictures.webp", width: 2400, height: 1500 },
      { title: "The finish", description: "Thumbnail, title and upload text, written from the film's own facts.", url: "/media/studio/ui-finish.webp", width: 2400, height: 1500 },
    ],
    stack: ["TypeScript", "Node.js", "React 19", "Vite", "Electron", "Playwright", "Three.js", "Cloudflare Workers"],
    links: [{ label: "Open doctorground.com", href: "https://doctorground.com" }],
  },
  {
    id: "merge-a-monster",
    name: "Merge A Monster",
    tagline: "Forty creatures, one merge at a time",
    description:
      "A merge tycoon for Roblox, still in development. Players merge monsters up a forty-rung ladder, earn cash every second, and send squads through portals to fight a central boss and raid other bases. I run all of it: game design, Luau, the creature pipeline, interface, camera and effects.",
    role: "Game designer & developer",
    company: "Independent",
    period: "Aug 2026 to now",
    year: "2026",
    group: "own",
    theme: { background: "#1F4FD8", text: "#FFFFFF", accent: "#FFC629" },
    facts: [
      { value: "40", label: "creatures in 11 body-plan groups" },
      { value: "32,180", label: "lines of Luau" },
      { value: "13", label: "chapters of game design" },
    ],
    notes: [
      {
        title: "A ladder you can read",
        body: "Every group of creatures shares a body plan and then breaks it: legs at tier 4, an upright stance at 7, wings at 26. A promotion looks like one, even from across the map.",
      },
      {
        title: "An art pipeline in Blender",
        body: "Meshes go through my own scripts for rigging, animation, export and upload, with receipts for every asset so a rebuild never guesses.",
      },
      {
        title: "Phones first",
        body: "Most players are on phones and tablets. An effect that does not fit there gets cut, not scaled down.",
      },
    ],
    galleries: [],
    stack: ["Luau", "Rojo", "Blender", "Python", "Lune"],
  },
  {
    id: "finnel",
    name: "Finnel",
    tagline: "An AI-first personal finance operating system",
    description:
      "A product I designed, built and shipped end to end: 19 feature modules across wallets, budgets, debt, goals, recurring transactions and an AI financial assistant. Built as a monorepo: Next.js 15 on the front, a standalone Hono API on Bun behind it, Drizzle over Postgres, with field-level encryption and 104 migrations as the schema source of truth. The hardest surfaces were cross-currency balance resolution and an AI gatekeeper that has to refuse confidently rather than hallucinate about someone's money.",
    role: "Founder & Principal Engineer",
    company: "Independent",
    period: "Jun 2026 to now",
    year: "2026",
    group: "own",
    theme: { background: "#06120D", text: "#FFFFFF", accent: "#6FE3A5" },
    galleries: [
      {
        title: "Landing",
        description:
          "The public face of the product: positioning, a live demo dashboard and bilingual copy, built to explain the value before asking for a signup.",
        url: "/assets/project-galleries/finnel-hero.jpeg",
        width: 2000,
        height: 1225,
      },
      {
        title: "Lumine, natural language capture",
        description:
          "Type a transaction the way you'd text it. Lumine parses amount, wallet, category and date in Indonesian or English, then shows the draft for confirmation before anything is written.",
        url: "/assets/project-galleries/finnel-ai.jpeg",
        width: 2000,
        height: 900,
      },
      {
        title: "Offline-First Delivery",
        description:
          "A PWA that opens cached data with no signal and queues new entries until the connection returns. Optimistic writes are reconciled on reconnect.",
        url: "/assets/project-galleries/finnel-performance.jpeg",
        width: 2000,
        height: 710,
      },
      {
        title: "Capture to Insight",
        description:
          "The three-step loop the product is organised around: log in seconds, see every wallet and budget in one view, then read the patterns back.",
        url: "/assets/project-galleries/finnel-how.jpeg",
        width: 2000,
        height: 882,
      },
    ],
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Hono",
      "Bun",
      "Drizzle ORM",
      "PostgreSQL",
      "Tailwind CSS",
      "OpenAI",
      "PWA",
    ],
    facts: [
      { value: "19", label: "feature modules" },
      { value: "104", label: "database migrations" },
      { value: "876", label: "commits" },
    ],
    // finnel.cloud did not answer on 22 Dec 2026. Put the link back once it does:
    // links: [{ label: "Open Finnel", href: "https://finnel.cloud" }],
  },
  {
    id: "gafi",
    name: "GAFI",
    tagline: "Industrial operations, one control plane",
    description:
      "An operations platform covering freezer logistics, reimbursements, stock control, asset tagging and approvals across hundreds of submodules. The hardest surface was the dynamic approval engine, routing a document through different chains depending on budget comparisons and arbitrary rule combinations, all configurable without a deploy.",
    role: "Senior Fullstack Developer",
    company: "Berjasa Consulting",
    period: "Apr 2023 to May 2023",
    year: "2023",
    group: "client",
    theme: { background: "#ECEAF3", text: "#17111F", accent: "#1F4FD8" },
    galleries: [
      {
        title: "Dynamic Approval Engine",
        description:
          "Configurable approval routing. Documents branch through different chains based on comparison conditions, from budget thresholds to compound rules, evaluated at runtime.",
        url: "/assets/project-galleries/gafi-dynamic-approval.jpeg",
        width: 779,
        height: 452,
      },
      {
        title: "Operations Dashboard",
        description:
          "Cross-module summary with inline call-to-action, built so an operator can move from signal to decision without leaving the view.",
        url: "/assets/project-galleries/gafi-dashboard.jpeg",
        width: 780,
        height: 452,
      },
    ],
    stack: ["Vue.js", "Laravel", "Tailwind CSS", "RabbitMQ", "PostgreSQL"],
  },
  {
    id: "bepos",
    name: "BePOS",
    tagline: "Point of sale with milligram-accurate stock",
    description:
      "A POS system handling sales, inventory and payment processing end to end. The defining problem was stock resolution: a single cup of coffee consumes sugar and powder in grams or milligrams, and every ingredient class needs its own consumption formula. Getting deduction correct across composite products was the core engineering work.",
    role: "Senior Fullstack Developer",
    company: "Berjasa Consulting",
    period: "Nov 2022 to Sep 2023",
    year: "2023",
    group: "client",
    theme: { background: "#ECEAF3", text: "#17111F", accent: "#1F4FD8" },
    galleries: [
      {
        title: "Central Area",
        description:
          "Head-of-department view combining sales tracking and revenue reporting into a single decision surface.",
        url: "/assets/project-galleries/bepos-central-area.jpeg",
        width: 800,
        height: 500,
      },
      {
        title: "Cashier Area",
        description:
          "Order flow wired to integrated payment, with stock deducted through each product's own composition formula on completion.",
        url: "/assets/project-galleries/bepos-cashier-area.jpeg",
        width: 800,
        height: 500,
      },
    ],
    stack: ["Vue.js", "Laravel", "Tailwind CSS", "RabbitMQ", "Socket.io"],
  },
  {
    id: "beattendance",
    name: "BeAttendance",
    tagline: "Workforce attendance, automated",
    description:
      "Employee attendance tracking built for businesses that had outgrown spreadsheets. Authentication, leave and sick requests, shift management and live location-verified check-in, designed so administrators spend minutes rather than days on payroll reconciliation.",
    role: "Senior Fullstack Developer",
    company: "Berjasa Consulting",
    period: "Jul 2023 to Oct 2023",
    year: "2023",
    group: "client",
    theme: { background: "#ECEAF3", text: "#17111F", accent: "#1F4FD8" },
    galleries: [
      {
        title: "Role Authorization",
        description:
          "Granular permission matrix mapping roles to module-level access.",
        url: "/assets/project-galleries/beattendance-role-authorization.jpeg",
        width: 800,
        height: 466,
      },
      {
        title: "Attendance Tracker",
        description:
          "Per-employee attendance timeline with shift context and exception flagging.",
        url: "/assets/project-galleries/beattendance-attendance-tracker.jpeg",
        width: 800,
        height: 464,
      },
      {
        title: "Live Attendance",
        description:
          "Location-verified check-in surfaced to management in real time.",
        url: "/assets/project-galleries/beattendance-live-attendance.jpeg",
        width: 800,
        height: 500,
      },
    ],
    stack: ["Next.js", "Laravel", "TypeScript", "Google Maps API"],
  },
  {
    id: "ecatalogue",
    name: "eCatalogue",
    tagline: "Digital product catalogue for WIKA Gedung",
    description:
      "Catalogue management for a commercial construction group, extending past product presentation into legal documentation and contract handling. Built the interface layer and the multi-document SPM workflow.",
    role: "Frontend Developer & UI/UX Designer",
    company: "Berjasa Consulting",
    period: "Nov 2020 to May 2021",
    year: "2021",
    group: "client",
    theme: { background: "#ECEAF3", text: "#17111F", accent: "#1F4FD8" },
    galleries: [
      {
        title: "Multiple SPM Documents",
        description: "Batch document handling across a single contract scope.",
        url: "/assets/project-galleries/wika-multiple-spm.jpeg",
        width: 956,
        height: 1920,
      },
      {
        title: "SPM Document",
        description: "Single document detail with contract-level metadata.",
        url: "/assets/project-galleries/wika-spm.jpeg",
        width: 956,
        height: 1920,
      },
      {
        title: "Dashboard",
        description: "Catalogue overview and document status at a glance.",
        url: "/assets/project-galleries/wika-dashboard.jpeg",
        width: 1033,
        height: 1920,
      },
    ],
    stack: ["SASS", "JavaScript", "jQuery", "UI/UX"],
  },
  {
    id: "becoffee-mobile",
    name: "BeCoffee Mobile",
    tagline: "Ordering, from menu to pickup",
    description:
      "Cross-platform ordering app with menu exploration, drink customisation, order tracking and promotions, wired to the same inventory backbone as BePOS.",
    role: "Mobile Developer",
    company: "Berjasa Consulting",
    period: "Nov 2022 to Sep 2023",
    year: "2023",
    group: "archive",
    theme: { background: "#ECEAF3", text: "#17111F", accent: "#1F4FD8" },
    galleries: [],
    stack: ["React Native", "Redux", "Laravel", "RabbitMQ", "Socket.io"],
  },
  {
    id: "sekata",
    name: "SEKATA",
    tagline: "Foundation and university administration",
    description:
      "Management platform covering university operations and foundation financial records, consolidating administrative processes that previously lived across disconnected systems.",
    role: "Fullstack Developer",
    company: "Berjasa Consulting",
    period: "Jan 2022 to Oct 2022",
    year: "2022",
    group: "archive",
    theme: { background: "#ECEAF3", text: "#17111F", accent: "#1F4FD8" },
    galleries: [],
    stack: ["AJAX", "CodeIgniter", "Bootstrap", "SASS"],
  },
  {
    id: "asatu",
    name: "ASATU",
    tagline: "University data at institutional scale",
    description:
      "Administrative system unifying student information, academic records and faculty data for university-wide operations.",
    role: "Frontend Developer",
    company: "Berjasa Consulting",
    period: "Jun 2021 to Jan 2022",
    year: "2022",
    group: "archive",
    theme: { background: "#ECEAF3", text: "#17111F", accent: "#1F4FD8" },
    galleries: [],
    stack: ["jQuery", "AJAX", "Bootstrap", "SASS"],
  },
  {
    id: "becoffee",
    name: "BeCoffee",
    tagline: "Product-led brand site",
    description:
      "Marketing site built around the product rather than the company. Visual-forward, with product detail and customer reviews as the primary navigation.",
    role: "Fullstack Developer",
    company: "Berjasa Consulting",
    period: "Mar 2022 to May 2022",
    year: "2022",
    group: "archive",
    theme: { background: "#ECEAF3", text: "#17111F", accent: "#1F4FD8" },
    galleries: [],
    stack: ["Laravel", "AJAX", "Bootstrap"],
  },
  {
    id: "shopiea",
    name: "Shopiea",
    tagline: "Storefront build, delivered as mentorship",
    description:
      "An e-commerce storefront with product browsing and secure checkout, built while mentoring the client team through the frontend architecture.",
    role: "Mentor & Frontend Developer",
    company: "Berjasa Consulting",
    period: "Jun 2022 to Aug 2022",
    year: "2022",
    group: "archive",
    theme: { background: "#ECEAF3", text: "#17111F", accent: "#1F4FD8" },
    galleries: [],
    stack: ["SASS", "Tailwind CSS", "Laravel", "UI/UX"],
  },
];

export const ownProjects = projects.filter((p) => p.group === "own");
export const clientProjects = projects.filter((p) => p.group === "client");
export const archiveProjects = projects.filter((p) => p.group === "archive");

/** Projects with enough to show for a page of their own. */
export const caseStudies = projects.filter((p) => p.group !== "archive");
