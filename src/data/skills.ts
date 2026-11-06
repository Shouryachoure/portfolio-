import { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages used for systems engineering, AI pipelines, and application logic.",
    icon: "Code2",
    skills: [
      { name: "Python", description: "Primary language for AI/ML modeling, scripting, and FastAPI backends.", highlight: true },
      { name: "JavaScript", description: "Modern ES6+ development across full-stack applications.", highlight: false },
      { name: "TypeScript", description: "Type-safe engineering for scalable React & Next.js architectures.", highlight: true },
      { name: "SQL", description: "Relational querying, schema design, and query optimization.", highlight: false },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    description: "Building responsive, high-performance interfaces with modern design systems.",
    icon: "Layout",
    skills: [
      { name: "React", description: "Component-driven interactive UI development with modern hooks.", highlight: true },
      { name: "Next.js", description: "App Router, Server Components, SSR/SSG, and optimized routing.", highlight: true },
      { name: "HTML", description: "Semantic markup, accessibility standards, and SEO best practices.", highlight: false },
      { name: "CSS", description: "Modern styling, fluid layouts, keyframes, and CSS grid architectures.", highlight: false },
      { name: "Tailwind CSS", description: "Utility-first design systems and custom glassmorphism styling.", highlight: true },
    ],
  },
  {
    id: "backend",
    title: "Backend & Systems",
    description: "Scalable server architectures, asynchronous workers, and robust API endpoints.",
    icon: "Server",
    skills: [
      { name: "Node.js", description: "Event-driven asynchronous server execution and microservices.", highlight: true },
      { name: "Express.js", description: "Lightweight routing, custom middleware pipelines, and API services.", highlight: false },
      { name: "FastAPI", description: "High-speed asynchronous Python framework for AI model inference.", highlight: true },
      { name: "REST APIs", description: "RESTful architecture, status semantics, and contract validation.", highlight: false },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Practical intelligent systems, agent workflows, and LLM orchestration.",
    icon: "Cpu",
    skills: [
      { name: "Machine Learning", description: "Foundational algorithms, model evaluation, and predictive pipelines.", highlight: true },
      { name: "LLM Integration", description: "Connecting modern LLMs to applications via structured APIs.", highlight: true },
      { name: "Prompt Engineering", description: "System prompting, context structuring, few-shot patterns, and chain-of-thought.", highlight: false },
      { name: "AI Agents", description: "Autonomous workflow agents, tool execution, and orchestration pipelines.", highlight: true },
    ],
  },
  {
    id: "database-tools",
    title: "Database & Developer Tools",
    description: "Data persistence, version control, and containerized deployment workflows.",
    icon: "Database",
    skills: [
      { name: "PostgreSQL", description: "Robust relational data storage, indexing, and complex joins.", highlight: true },
      { name: "Supabase", description: "Cloud PostgreSQL backend, Auth, Realtime, and storage buckets.", highlight: true },
      { name: "Git", description: "Version control workflows, branch management, and merge resolution.", highlight: false },
      { name: "GitHub", description: "Collaborative repository workflows, issues, and CI/CD pipelines.", highlight: false },
      { name: "Docker", description: "Containerized application environments and reproducible runtime stacks.", highlight: true },
    ],
  },
];

