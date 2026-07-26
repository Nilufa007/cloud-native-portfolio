import {
  FiActivity,
  FiCloud,
  FiDatabase,
  FiMonitor,
  FiServer,
  FiSettings,
} from "react-icons/fi";
import type { IconType } from "react-icons";

export interface SkillCategory {
  title: string;
  icon: IconType;
  items: string[];
}

export const skills: SkillCategory[] = [
  {
    title: "Frontend",
    icon: FiMonitor,
    items: [
      "React",
      "TypeScript",
      "Vite",
      "Chakra UI",
      "Apollo Client",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Backend",
    icon: FiServer,
    items: [
      "Node.js",
      "Express.js",
      "REST API",
      "GraphQL",
      "Apollo Server",
      "Stripe",
    ],
  },
  {
    title: "Database",
    icon: FiDatabase,
    items: [
      "MongoDB",
      "Mongoose",
      "Redis",
    ],
  },
  {
    title: "Cloud",
    icon: FiCloud,
    items: [
      "AWS",
      "EC2",
      "IAM",
      "Amazon S3",
      "Amazon SES",
      "CloudFront",
      "Route 53",
    ],
  },
  {
    title: "DevOps",
    icon: FiSettings,
    items: [
      "Docker",
      "Kubernetes",
      "Linux",
      "GitHub Actions",
      "Terraform",
      "Nginx",
    ],
  },
  {
    title: "Tools & Monitoring",
    icon: FiActivity,
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Prometheus",
      "Grafana",
    ],
  },
];