import { Project } from "@/types";

export const projectsData: Project[] = [
  {
    id: "lifelink",
    title: "LifeLink",
    tagline: "Emergency healthcare coordination & dispatch network",
    description:
      "An emergency healthcare coordination platform connecting patients, hospitals, and ambulance operators for rapid medical response.",
    fullDescription:
      "LifeLink bridges the critical minutes during medical emergencies by unifying patients, nearest available hospital facilities, and emergency transport units into a coordinated, real-time ecosystem. Features intelligent routing assistance, verified identity protocols, and automated triage alerts.",
    category: "Full-Stack",
    tags: ["React", "TypeScript", "Node.js", "Supabase", "Maps API", "AI Triage"],
    coverImage: "/projects/lifelink.svg",
    // EDITABLE: Add your actual GitHub repository URL below
    githubUrl: "https://github.com/shouryachoure/lifelink",
    // EDITABLE: Add your actual Live Demo URL below
    demoUrl: "https://lifelink-demo.example.com",
    highlights: [
      "Emergency triage & automated dispatch workflows",
      "Real-time location-based hospital & ambulance coordination",
      "Secure role-based authentication (Patients, Hospitals, Dispatchers)",
      "Instant push notifications and critical status streaming",
      "Unified healthcare ecosystem connectivity",
    ],
    features: [
      "Interactive hospital locator with capacity status",
      "Live GPS tracking for dispatched emergency response units",
      "Quick-dial emergency distress signaling with instant geolocation",
      "Medical summary sharing with incoming trauma centers",
    ],
    architecture: [
      "Frontend: React with TypeScript and responsive Tailwind interface",
      "Backend: Node.js server handling websocket dispatch signals",
      "Data layer: Supabase PostgreSQL with real-time subscriptions",
      "Mapping: Interactive geospatial routing for closest response units",
    ],
    status: "Active Project",
    featured: true,
  },
  {
    id: "cypher-os",
    title: "Cypher OS",
    tagline: "Intelligent voice-driven AI system interface & orchestrator",
    description:
      "An intelligent AI assistant and system interface focused on voice interaction, orchestration, and intelligent automation.",
    fullDescription:
      "Cypher OS acts as an agentic system layer combining conversational voice intelligence with low-latency workflow execution. Built to bridge human natural language requests with local and cloud software tools, system telemetry, and autonomous decision routines.",
    category: "AI & ML",
    tags: ["Python", "FastAPI", "LLMs", "Voice AI", "Agent Pipelines", "REST APIs"],
    coverImage: "/projects/cypher-os.svg",
    // EDITABLE: Add your actual GitHub repository URL below
    githubUrl: "https://github.com/shouryachoure/cypher-os",
    // EDITABLE: Add your actual Live Demo URL below
    demoUrl: "https://cypher-os.example.com",
    highlights: [
      "Autonomous multi-step AI agent architecture",
      "Real-time streaming voice pipeline with speech synthesis",
      "High-concurrency asynchronous FastAPI backend orchestration",
      "Structured LLM function calling and system tool execution",
    ],
    features: [
      "Sub-second voice input transcription and contextual parsing",
      "Extensible tool calling system for desktop and cloud automation",
      "Session context memory with dynamic prompt management",
      "Developer dashboard for inspecting agent thought chains",
    ],
    architecture: [
      "Core Engine: Python 3.11 with asynchronous FastAPI event loop",
      "LLM Layer: Provider-agnostic orchestration via structured JSON schema",
      "Audio Engine: Local / API-based speech-to-text and streaming audio return",
      "Safety: Sandboxed command verification before execution",
    ],
    status: "In Development",
    featured: true,
  },
  {
    id: "fitmate",
    title: "FitMate",
    tagline: "Personalized fitness & structured nutrition management",
    description:
      "A fitness and nutrition management platform with personalized tracking, structured food logging, and workout management.",
    fullDescription:
      "FitMate simplifies daily health habits by eliminating cumbersome tracking interfaces. Users can log micronutrients and workouts, define training schedules, and inspect clear longitudinal progress metrics.",
    category: "Full-Stack",
    tags: ["React", "TypeScript", "Supabase", "Tailwind CSS", "Data Analytics"],
    coverImage: "/projects/fitmate.svg",
    // EDITABLE: Add your actual GitHub repository URL below
    githubUrl: "https://github.com/shouryachoure/fitmate",
    // EDITABLE: Add your actual Live Demo URL below
    demoUrl: "https://fitmate-demo.example.com",
    highlights: [
      "Accurate macro & micronutrient nutrition tracking",
      "Comprehensive nutritional database with rapid search",
      "Frictionless user onboarding and dietary target configuration",
      "Visual fitness analytics and training progression logs",
    ],
    features: [
      "Custom workout splits with set, rep, and weight logging",
      "Daily caloric balance and target adherence graphs",
      "Streak tracking and milestone celebration triggers",
      "Offline-capable data sync via local storage buffer",
    ],
    architecture: [
      "Frontend: React with type-safe state containers",
      "Database: Supabase PostgreSQL with Row Level Security (RLS)",
      "Auth: Supabase JWT session management",
      "Styling: Responsive dark/light capable Tailwind design",
    ],
    status: "Completed",
    featured: true,
  },
  {
    id: "force-fitness",
    title: "Force Fitness",
    tagline: "Comprehensive gym management & operations platform",
    description:
      "A gym management application designed to help owners manage members, payments, and daily operations.",
    fullDescription:
      "Force Fitness provides fitness center operators with a modern administrative control plane. Replaces fragmented spreadsheets with centralized member rosters, recurring fee tracking, and daily operational dashboards.",
    category: "Systems",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Dashboard"],
    coverImage: "/projects/force-fitness.svg",
    // EDITABLE: Add your actual GitHub repository URL below
    githubUrl: "https://github.com/shouryachoure/force-fitness",
    // EDITABLE: Add your actual Live Demo URL below
    demoUrl: "https://force-fitness.example.com",
    highlights: [
      "Complete member lifecycle tracking and registration",
      "Flexible membership tier configuration and renewal alerts",
      "Payment record logging and dues status monitoring",
      "Facility access logging and capacity tracking",
    ],
    features: [
      "Admin analytics dashboard summarizing active vs expired memberships",
      "Automated renewal reminder generation",
      "Role-based staff vs administrator permissions",
      "Exportable financial logs for accounting reconciliation",
    ],
    architecture: [
      "Framework: Next.js App Router with Server Actions",
      "Type Safety: End-to-end TypeScript interfaces",
      "Persistence: PostgreSQL with relational schema design",
      "UI: Clean editorial administrative dashboard",
    ],
    status: "Completed",
    featured: false,
  },
  {
    id: "midnight-builds",
    title: "Midnight Builds",
    tagline: "Independent software development & digital solutions initiative",
    description:
      "An independent software development initiative focused on building digital products and client solutions.",
    fullDescription:
      "Midnight Builds serves as the creative and engineering umbrella under which I design, architect, and ship high-grade web applications, automated workflows, and custom digital software for clients and independent initiatives.",
    category: "Ventures",
    tags: ["Next.js", "TypeScript", "Product Engineering", "Client Solutions", "AI Integration"],
    coverImage: "/projects/midnight-builds.svg",
    // EDITABLE: Add your actual GitHub repository URL if public
    githubUrl: "https://github.com/shouryachoure/midnight-builds",
    // Verified Live Website
    demoUrl: "https://midnightbuildsdev.ai.studio/",
    highlights: [
      "End-to-end web application development and product implementation",
      "Full-stack frontend and backend feature engineering",
      "API integrations, authentication, and database orchestration",
      "Translating complex client product requirements into reliable software",
    ],
    features: [
      "Custom full-stack web applications tailored to operational requirements",
      "Performance-optimized frontend architectures with high Core Web Vitals",
      "Integration with modern AI tools, payment gateways, and databases",
      "Continuous deployment pipelines on modern cloud infrastructure",
    ],
    architecture: [
      "Methodology: Agile sprint-based product implementation",
      "Stack: Next.js, Node.js, Python, TypeScript, Supabase, Tailwind CSS",
      "Deployment: Cloud-native edge hosting with continuous delivery",
    ],
    status: "Live & Active",
    featured: true,
  },
];
