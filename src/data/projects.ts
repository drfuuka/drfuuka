export type Gallery = {
  url: string;
  title: string;
  description?: string;
};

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
  featured: boolean;
  galleries: Gallery[];
  stack: string[];
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    id: "finnel",
    name: "Finnel",
    tagline: "An AI-first personal finance operating system",
    description:
      "A product I designed, built and shipped end to end — 19 feature modules across wallets, budgets, debt, goals, recurring transactions and an AI financial assistant. Built as a monorepo: Next.js 15 on the front, a standalone Hono API on Bun behind it, Drizzle over Postgres, with field-level encryption and 104 migrations as the schema source of truth. The hardest surfaces were cross-currency balance resolution and an AI gatekeeper that has to refuse confidently rather than hallucinate about someone's money.",
    role: "Founder & Principal Engineer",
    company: "Independent",
    period: "Jun 2026 — Present",
    year: "2026",
    featured: true,
    galleries: [
      {
        title: "Landing",
        description:
          "The public face of the product — positioning, live demo dashboard and bilingual copy, built to explain the value before asking for a signup.",
        url: "/assets/project-galleries/finnel-hero.jpeg",
      },
      {
        title: "Lumine — Natural Language Capture",
        description:
          "Type a transaction the way you'd text it. Lumine parses amount, wallet, category and date in Indonesian or English, then shows the draft for confirmation before anything is written.",
        url: "/assets/project-galleries/finnel-ai.jpeg",
      },
      {
        title: "Offline-First Delivery",
        description:
          "A PWA that opens cached data with no signal and queues new entries until the connection returns — optimistic writes reconciled on reconnect.",
        url: "/assets/project-galleries/finnel-performance.jpeg",
      },
      {
        title: "Capture to Insight",
        description:
          "The three-step loop the product is organised around: log in seconds, see every wallet and budget in one view, then read the patterns back.",
        url: "/assets/project-galleries/finnel-how.jpeg",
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
    links: [{ label: "Live", href: "https://finnel.cloud" }],
  },
  {
    id: "gafi",
    name: "GAFI",
    tagline: "Industrial operations, one control plane",
    description:
      "An operations platform covering freezer logistics, reimbursements, stock control, asset tagging and approvals across hundreds of submodules. The hardest surface was the dynamic approval engine — routing a document through different chains depending on budget comparisons and arbitrary rule combinations, all configurable without a deploy.",
    role: "Senior Fullstack Developer",
    company: "Berjasa Consulting",
    period: "Apr 2023 — May 2023",
    year: "2023",
    featured: true,
    galleries: [
      {
        title: "Dynamic Approval Engine",
        description:
          "Configurable approval routing. Documents branch through different chains based on comparison conditions — budget thresholds, greater/lower operators and compound rules — evaluated at runtime.",
        url: "/assets/project-galleries/gafi-dynamic-approval.jpeg",
      },
      {
        title: "Operations Dashboard",
        description:
          "Cross-module summary with inline call-to-action, built so an operator can move from signal to decision without leaving the view.",
        url: "/assets/project-galleries/gafi-dashboard.jpeg",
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
    period: "Nov 2022 — Sep 2023",
    year: "2023",
    featured: true,
    galleries: [
      {
        title: "Central Area",
        description:
          "Head-of-department view combining sales tracking and revenue reporting into a single decision surface.",
        url: "/assets/project-galleries/bepos-central-area.jpeg",
      },
      {
        title: "Cashier Area",
        description:
          "Order flow wired to integrated payment, with stock deducted through each product's own composition formula on completion.",
        url: "/assets/project-galleries/bepos-cashier-area.jpeg",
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
    period: "Jul 2023 — Oct 2023",
    year: "2023",
    featured: true,
    galleries: [
      {
        title: "Role Authorization",
        description:
          "Granular permission matrix mapping roles to module-level access.",
        url: "/assets/project-galleries/beattendance-role-authorization.jpeg",
      },
      {
        title: "Attendance Tracker",
        description:
          "Per-employee attendance timeline with shift context and exception flagging.",
        url: "/assets/project-galleries/beattendance-attendance-tracker.jpeg",
      },
      {
        title: "Live Attendance",
        description:
          "Location-verified check-in surfaced to management in real time.",
        url: "/assets/project-galleries/beattendance-live-attendance.jpeg",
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
    period: "Nov 2020 — May 2021",
    year: "2021",
    featured: true,
    galleries: [
      {
        title: "Multiple SPM Documents",
        description: "Batch document handling across a single contract scope.",
        url: "/assets/project-galleries/wika-multiple-spm.jpeg",
      },
      {
        title: "SPM Document",
        description: "Single document detail with contract-level metadata.",
        url: "/assets/project-galleries/wika-spm.jpeg",
      },
      {
        title: "Dashboard",
        description: "Catalogue overview and document status at a glance.",
        url: "/assets/project-galleries/wika-dashboard.jpeg",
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
    period: "Nov 2022 — Sep 2023",
    year: "2023",
    featured: false,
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
    period: "Jan 2022 — Oct 2022",
    year: "2022",
    featured: false,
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
    period: "Jun 2021 — Jan 2022",
    year: "2022",
    featured: false,
    galleries: [],
    stack: ["jQuery", "AJAX", "Bootstrap", "SASS"],
  },
  {
    id: "becoffee",
    name: "BeCoffee",
    tagline: "Product-led brand site",
    description:
      "Marketing site built around the product rather than the company — visual-forward, with product detail and customer reviews as the primary navigation.",
    role: "Fullstack Developer",
    company: "Berjasa Consulting",
    period: "Mar 2022 — May 2022",
    year: "2022",
    featured: false,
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
    period: "Jun 2022 — Aug 2022",
    year: "2022",
    featured: false,
    galleries: [],
    stack: ["SASS", "Tailwind CSS", "Laravel", "UI/UX"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const archiveProjects = projects.filter((p) => !p.featured);
