export type Role = {
  title: string;
  startDate: string;
  endDate: string;
  highlights: string[];
};

export type Experience = {
  company: string;
  client?: string;
  location: string;
  locationType: string;
  employmentType: string;
  roles: Role[];
};

export const experiences: Experience[] = [
  {
    company: "Barito Technologies Group",
    client: "Prudential",
    location: "Jakarta Selatan, Indonesia",
    locationType: "Hybrid",
    employmentType: "Full-time",
    roles: [
      {
        title: "Frontend Developer",
        startDate: "Jun 2024",
        endDate: "Present",
        highlights: [
          "Ship a React Native codebase to iOS and Android from one source, holding behaviour and visual parity across both platforms.",
          "Build mobile interfaces that stay responsive under real device constraints, leaning on the component layer instead of one-off patches.",
          "Own state architecture with Redux and Context, keeping data flow predictable as feature surface grows.",
          "Integrate the client with RESTful services and backend systems, including synchronisation and real-time updates.",
          "Cover behaviour with unit, integration and end-to-end tests in Jest and React Native Testing Library.",
          "Review code against React Native practice and maintain the team's quality bar.",
          "Write documentation that serves both engineers and end users.",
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
];
