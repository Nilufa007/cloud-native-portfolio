export interface Experience {
  id: number;
  role: string;
  company: string;
  employmentType:
    | "Full-time"
    | "Freelance"
    | "Contract"
    | "Part-time"
    | "Internship";
  location: string;
  duration: string;
  current: boolean;
  technologies: string[];
  responsibilities: string[];
  projects?: {
    name: string;
    url: string;
  }[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    role: "Quality Assurance Analyst (Session Review)",
    company: "Evely Market",
    employmentType: "Full-time",
    location: "Remote",
    duration: "Present",
    current: true,
    technologies: [
      "Datadog Session Replay",
      "Chrome DevTools",
      "Quality Assurance",
      "Regression Testing",
      "Bug Reporting",
      "UI Testing",
    ],
    responsibilities: [
      "Reviewed real user sessions using Datadog Session Replay to identify usability, functional, and performance issues.",
      "Investigated frontend problems using Chrome DevTools by analyzing console logs, network requests, and DOM elements.",
      "Documented reproducible bug reports with detailed steps, screenshots, and supporting evidence.",
      "Collaborated with developers to validate fixes and improve application quality.",
      "Performed regression testing before production deployments to ensure release stability.",
    ],
  },

  {
    id: 2,
    role: "Shopify Developer",
    company: "Self-Employed",
    employmentType: "Freelance",
    location: "Remote",
    duration: "2023 – Present",
    current: true,
    technologies: [
      "Shopify",
      "Liquid",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
      "Theme Customization",
    ],
    responsibilities: [
      "Built responsive Shopify storefronts using Liquid, HTML, CSS, and JavaScript.",
      "Customized Shopify themes, templates, sections, and navigation to meet client requirements.",
      "Configured products, collections, payment gateways, and store settings.",
      "Improved storefront performance, accessibility, and overall user experience.",
      "Delivered production-ready e-commerce solutions for international clients.",
    ],
    projects: [
      {
        name: "Lynzie Bremner",
        url: "https://shop.lynziebremner.com/",
      },
      {
        name: "That's Mine",
        url: "https://thatsmine.com/",
      },
    ],
  },

  {
    id: 3,
    role: "WordPress Developer",
    company: "Self-Employed",
    employmentType: "Freelance",
    location: "Remote",
    duration: "2022 – Present",
    current: true,
    technologies: [
      "WordPress",
      "Elementor",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
      "SEO",
      "Performance Optimization",
    ],
    responsibilities: [
      "Developed responsive WordPress websites using Elementor and custom CSS.",
      "Customized themes and page layouts based on business requirements.",
      "Optimized website performance, SEO, accessibility, and responsiveness.",
      "Managed plugins, content, and overall website configuration.",
      "Delivered production-ready business websites for international clients.",
    ],
    projects: [
      {
        name: "Japanese NE",
        url: "https://japanesene.com/",
      },
    ],
  },
];