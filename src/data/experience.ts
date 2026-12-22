export type Role = {
  title: string;
  startDate: string;
  endDate: string;
  highlights: string[];
};

export type Experience = {
  company: string;
  client?: string;
  location?: string;
  locationType?: string;
  employmentType?: string;
  roles: Role[];
};

export const experiences: Experience[] = [
  {
    company: "NTT DATA",
    roles: [
      {
        title: "Frontend Developer",
        startDate: "Apr 2026",
        endDate: "Present",
        highlights: [
          "Build and maintain enterprise web applications.",
          "Translate complex business requirements into reliable, user-friendly interfaces.",
          "Own state management, API integration and performance optimization within a scalable frontend architecture.",
        ],
      },
    ],
  },
  {
    company: "Rey.id",
    roles: [
      {
        title: "Frontend Developer",
        startDate: "Oct 2025",
        endDate: "Apr 2026",
        highlights: [
          "Built and maintained web applications in the healthcare domain, focused on internal tools and operational dashboards.",
          "Translated complex business and medical workflows into reliable, user-friendly interfaces.",
          "Handled state management, API integration and performance optimization within a scalable frontend architecture.",
        ],
      },
    ],
  },
  {
    company: "Barito Integra Technology",
    client: "Prudential",
    location: "Jakarta Selatan, Indonesia",
    locationType: "Hybrid",
    employmentType: "Full-time",
    roles: [
      {
        title: "Frontend Developer",
        startDate: "Jun 2024",
        endDate: "Oct 2025",
        highlights: [
          "Shipped a React Native codebase to iOS and Android from one source, holding behaviour and visual parity across both platforms.",
          "Built mobile interfaces that stayed responsive under real device constraints, leaning on the component layer instead of one-off patches.",
          "Owned state architecture with Redux and Context, keeping data flow predictable as feature surface grew.",
          "Integrated the client with RESTful services and backend systems, including synchronisation and real-time updates.",
          "Covered behaviour with unit, integration and end-to-end tests in Jest and React Native Testing Library.",
          "Reviewed code against React Native practice and maintained the team's quality bar.",
          "Wrote documentation that served both engineers and end users.",
        ],
      },
    ],
  },
  {
    company: "Berjasa Consulting",
    location: "Jakarta, Indonesia",
    locationType: "On-site",
    employmentType: "Full-time",
    roles: [
      {
        title: "Software Engineer & Senior Fullstack Developer",
        startDate: "May 2021",
        endDate: "May 2024",
        highlights: [
          "Built front-end and back-end systems against established design patterns and architectural principles.",
          "Designed responsive interfaces that hold up across device classes without losing functionality.",
          "Integrated interface layers with backend logic to deliver scalable, production-grade systems.",
          "Maintained client-side code for continuous performance and usability improvement.",
          "Tested and debugged across the stack with automated frameworks.",
          "Led code reviews and shaped the team's coding standards.",
          "Produced documentation supporting onboarding, troubleshooting and maintenance.",
        ],
      },
      {
        title: "Frontend Developer & UI/UX Designer",
        startDate: "Nov 2020",
        endDate: "May 2021",
        highlights: [
          "Wrote clean, testable and maintainable code directly from design specifications.",
          "Developed responsive websites tuned for every target device.",
          "Designed pixel-accurate UI/UX for web and mobile with close attention to detail.",
          "Converted design prototypes into production HTML and CSS.",
          "Maintained client-side code for the best possible user experience.",
        ],
      },
    ],
  },
  {
    company: "Lefgrin Tekno Kreatif",
    location: "East Jakarta, Indonesia",
    locationType: "Remote",
    employmentType: "Freelance",
    roles: [
      {
        title: "Frontend Developer & UI/UX Designer",
        startDate: "Jun 2021",
        endDate: "Dec 2021",
        highlights: [
          "Translated design into code and maintained it through delivery.",
          "Built products from scratch to a standard the client could ship.",
          "Designed mobile and web UI/UX for client-facing applications.",
          "Collaborated with engineering to develop new product directions.",
        ],
      },
    ],
  },
  {
    company: "Wonder Print",
    location: "East Jakarta, Indonesia",
    locationType: "On-site",
    employmentType: "Full-time",
    roles: [
      {
        title: "Web Designer",
        startDate: "Dec 2019",
        endDate: "Nov 2020",
        highlights: [
          "Supported design and web teams on marketing pages and e-commerce interfaces aligned to brand.",
          "Produced digital assets — banners, hero sections, product highlights — in Figma and Adobe tools.",
          "Translated mockups into responsive HTML/CSS prototypes for internal review.",
          "Held brand consistency across type, colour and layout systems.",
        ],
      },
    ],
  },
  {
    company: "Ginga ID",
    roles: [
      {
        title: "Junior Web Designer",
        startDate: "Apr 2019",
        endDate: "Oct 2019",
        highlights: ["Created and managed website designs."],
      },
    ],
  },
];
