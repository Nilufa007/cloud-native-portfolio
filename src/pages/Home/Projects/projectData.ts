import ecommerce from "../../../assets/projects/ecommerce.webp";
import blog from "../../../assets/projects/cloud-blog.webp";
import graphql from "../../../assets/projects/graphql-task.webp";
import monitoring from "../../../assets/projects/monitoring.webp";
import terraform from "../../../assets/projects/terraform.webp";
import portfolio from "../../../assets/projects/portfolio.webp";

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  live: string;
  featured: boolean;
  status: "Completed" | "In Progress";
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Cloud Native E-Commerce",
    description:
      "Enterprise-grade MERN e-commerce platform featuring Stripe payments, Amazon S3 file storage, Amazon SES email notifications, Docker, and AWS deployment.",
    image: ecommerce,
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Stripe",
      "Amazon S3",
      "Amazon SES",
      "Docker",
      "AWS",
    ],
    github: "",
    live: "",
    featured: true,
    status: "Completed",
  },
  {
    id: 2,
    title: "Cloud Native Blog Platform",
    description:
      "Containerized blogging platform deployed with Docker, Kubernetes, Nginx and GitHub Actions CI/CD on AWS.",
    image: blog,
    technologies: [
      "React",
      "Node.js",
      "Docker",
      "Kubernetes",
      "Nginx",
      "GitHub Actions",
      "AWS",
    ],
    github: "",
    live: "",
    featured: true,
    status: "Completed",
  },
  {
    id: 3,
    title: "GraphQL Task Manager",
    description:
      "Task management system powered by GraphQL, Apollo Server, Apollo Client and MongoDB.",
    image: graphql,
    technologies: [
      "GraphQL",
      "Apollo Server",
      "Apollo Client",
      "MongoDB",
      "React",
    ],
    github: "",
    live: "",
    featured: true,
    status: "Completed",
  },
  {
    id: 4,
    title: "Cloud Infrastructure as Code",
    description:
      "Provisioning AWS infrastructure using Terraform with EC2, IAM, S3 and Route 53 resources.",
    image: terraform,
    technologies: [
      "Terraform",
      "AWS",
      "EC2",
      "IAM",
      "Amazon S3",
      "Route 53",
    ],
    github: "",
    live: "",
    featured: false,
    status: "Completed",
  },
  {
    id: 5,
    title: "Kubernetes Monitoring Dashboard",
    description:
      "Real-time monitoring stack using Prometheus and Grafana for Kubernetes workloads.",
    image: monitoring,
    technologies: [
      "Prometheus",
      "Grafana",
      "Kubernetes",
      "Docker",
    ],
    github: "",
    live: "",
    featured: false,
    status: "Completed",
  },
  {
    id: 6,
    title: "Developer Portfolio",
    description:
      "Responsive Cloud Native Engineer portfolio built with React, TypeScript, Chakra UI and Vite.",
    image: portfolio,
    technologies: [
      "React",
      "TypeScript",
      "Chakra UI",
      "Vite",
    ],
    github: "",
    live: "",
    featured: false,
    status: "In Progress",
  },
];