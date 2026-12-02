import { ExperienceItem } from "@/types";
import { personalData } from "./personal";

export const experienceData: ExperienceItem[] = [
  {
    role: "Freelance Developer",
    organization: personalData.business.name,
    // EDITABLE: Adjust your start and end dates below
    period: "2024 — Present",
    location: "Remote / Nagpur, India",
    link: personalData.business.website,
    statusBadge: "Active Venture",
    isCurrent: true,
    description: [
      "Worked on web application development and product implementation.",
      "Developed frontend and backend functionality across full-stack projects.",
      "Integrated APIs and database services for real-time and persistent data needs.",
      "Translated product requirements into functional, maintainable, and responsive software.",
    ],
    tags: [
      "Full-Stack Development",
      "Next.js",
      "TypeScript",
      "API Integration",
      "Database Systems",
      "Product Delivery",
    ],
  },
];

