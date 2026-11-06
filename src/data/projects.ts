import { Project } from "@/types";

export const projectsData: Project[] = [
  {
    id: "cypher-os",
    rank: 1,
    title: "Cypher OS",
    tagline: "Intelligent AI Assistant & System Operating Environment",
    description:
      "An intelligent AI assistant and system interface designed to unify conversational AI, real-time voice streaming, multi-model orchestration, and system-level execution.",
    fullDescription:
      "Cypher OS is an ambitious AI-powered intelligent operating environment engineered to bridge natural human speech with low-latency workflow execution and autonomous tools. Rather than acting as a simple text chatbot, Cypher OS implements a modular event-driven architecture that orchestrates multiple LLM providers (Gemini, Groq, Ollama) and connects them to audio streaming pipelines (LiveKit, Sarvam AI STT, OpenAI TTS) and local system runtime services.",
    vision:
      "To build an intelligent system-level interface where voice interaction is instantaneous, tool calling is reliable, and model providers are orchestrated dynamically based on reasoning complexity, latency requirements, and privacy constraints.",
    category: "AI & ML",
    coverImage: "/projects/cypher-os.svg",
    architectureImage: "/projects/cypher-os-architecture.svg",
    tags: [
      "Python",
      "FastAPI",
      "Gemini API",
      "Ollama",
      "Groq LPU",
      "LiveKit",
      "Sarvam AI STT",
      "OpenAI TTS",
      "WebSockets",
      "Agent Pipelines",
    ],
    // EDITABLE: Add your verified GitHub repo & Demo URLs below
    githubUrl: "https://github.com/shouryachoure/cypher-os",
    demoUrl: "https://cypher-os.example.com",
    caseStudyUrl: "/projects/cypher-os",
    highlights: [
      "Sub-second voice input transcription and contextual parsing via Sarvam AI & LiveKit",
      "Multi-provider LLM routing: Gemini for deep reasoning, Groq LPU for low-latency dialogue, Ollama for local privacy",
      "High-concurrency asynchronous FastAPI backend orchestration with WebSocket event streams",
      "Modular tool execution framework with schema-validated system command dispatch",
      "Session context memory with dynamic sliding window and token pruning",
    ],
    architectureLayers: [
      {
        layer: "Voice Input & Output Pipeline",
        description: "Low-latency bidirectional audio streaming architecture",
        items: [
          "LiveKit WebRTC real-time room for continuous bi-directional voice streams",
          "Sarvam AI STT for high-accuracy speech transcription (optimized for English & Indian linguistic nuances)",
          "OpenAI TTS audio generation with incremental chunk streaming back to client",
        ],
      },
      {
        layer: "Asynchronous Backend & Service Mesh",
        description: "Event-driven Python 3.11 engine handling state and communication",
        items: [
          "FastAPI ASGI runtime managing high-throughput WebSocket sessions",
          "Decoupled asynchronous worker queue for background system operations",
          "Structured JSON contract validation between client UI and agent layer",
        ],
      },
      {
        layer: "Agent Orchestration & Reasoning",
        description: "Multi-turn context management and tool selection engine",
        items: [
          "Intent classification router determining conversational vs actionable commands",
          "Stateful memory store tracking conversation history and session parameters",
          "Dynamic prompt assembly with injected system constraints and tool schemas",
        ],
      },
      {
        layer: "LLM Provider Integration Grid",
        description: "Dynamic model dispatch based on task profiles and latency budgets",
        items: [
          "Google Gemini 1.5/2.0 API: Complex multi-modal reasoning and deep conceptual synthesis",
          "Groq LPU Inference: Sub-120ms Time-To-First-Token (TTFT) for snappy conversational flow",
          "Ollama Local Engine: Offline edge fallback runtime when network access is constrained",
        ],
      },
      {
        layer: "System-Level Interop & Tool Execution",
        description: "Safe environment execution for external APIs and tools",
        items: [
          "Sandboxed execution guard verifying commands before shell invocation",
          "External REST API connectors with asynchronous retry and error handling",
          "Live client telemetry streaming state updates directly into the UI dashboard",
        ],
      },
    ],
    challenges: [
      {
        challenge: "Voice Pipeline Latency & Turn-Taking",
        solution:
          "Traditional request-response cycles create awkward conversational pauses. Cypher OS uses WebRTC via LiveKit paired with Groq's high-speed inference and streaming TTS chunking to minimize turn-around latency below 450ms.",
      },
      {
        challenge: "Multi-Provider LLM Orchestration & Failover",
        solution:
          "Relying on a single provider creates single-point-of-failure and rate-limit bottlenecks. Designed a unified interface adapter pattern that falls back from Groq to Gemini or local Ollama instances based on health checks.",
      },
      {
        challenge: "Reliable Tool Calling Without Model Hallucination",
        solution:
          "Implemented strict Pydantic JSON schema definitions with double-pass verification before executing any system command or external API call.",
      },
    ],
    statusBreakdown: {
      implemented: [
        "FastAPI asynchronous backend core and WebSocket connection manager",
        "Groq and Google Gemini API integration with streaming response chunking",
        "Tool router architecture and structured function calling specifications",
        "Session conversation memory buffer and context window manager",
      ],
      planned: [
        "LiveKit production WebRTC audio room deployment",
        "Full Sarvam AI STT real-time continuous streaming integration",
        "Local Ollama automatic offline failover daemon",
        "Native desktop system-level daemon installer",
      ],
    },
    status: "Flagship Initiative",
    featured: true,
  },
  {
    id: "lifelink",
    rank: 2,
    title: "LifeLink",
    tagline: "India-Focused Emergency Healthcare & Dispatch Network",
    description:
      "An emergency healthcare coordination platform connecting patients, ambulance operators, and trauma centers into a synchronized real-time ecosystem.",
    fullDescription:
      "LifeLink addresses the critical 'Golden Hour' delays in Indian emergency healthcare by eliminating communication bottlenecks between distress callers, ambulance drivers, and emergency hospital triage teams. Designed with a pilot rollout for Nagpur, Maharashtra, LifeLink unifies real-time GPS tracking, OSRM routing, bed availability verification, and role-based operational panels.",
    vision:
      "To build an interoperable emergency healthcare backbone tailored for Indian urban and suburban infrastructure, ensuring rapid dispatch, zero-lag hospital readiness, and transparent routing.",
    pilotLocation: "Nagpur, Maharashtra [MH-31]",
    category: "Healthcare & Systems",
    coverImage: "/projects/lifelink.svg",
    architectureImage: "/projects/lifelink-architecture.svg",
    tags: [
      "React 19",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express",
      "Prisma ORM",
      "Supabase",
      "PostgreSQL",
      "Leaflet",
      "OpenStreetMap",
      "OSRM",
    ],
    // EDITABLE: Add your verified GitHub repo & Demo URLs below
    githubUrl: "https://github.com/shouryachoure/lifelink",
    demoUrl: "https://lifelink-demo.example.com",
    caseStudyUrl: "/projects/lifelink",
    highlights: [
      "Three distinct user ecosystems: Patient Mobile Web, Ambulance Driver HUD, Hospital Trauma Center Panel",
      "OSRM and Leaflet geospatial engine for dynamic shortest-path routing and traffic-aware ETA",
      "Instant one-tap emergency SOS with automated reverse-geocoding and nearest hospital Discovery",
      "Real-time ICU bed and emergency trauma readiness verification prior to patient arrival",
      "Node.js + Express backend powered by Prisma ORM and Supabase PostgreSQL with Row Level Security",
    ],
    ecosystems: [
      {
        name: "1. Patient Portal",
        description: "Distress caller interface focused on speed, clarity, and zero cognitive load",
        capabilities: [
          "One-tap Emergency SOS with automatic GPS location extraction",
          "Real-time ambulance discovery and live turn-by-turn vehicle tracking",
          "Nearby verified hospital directory with emergency contact numbers and directions",
          "Doctor appointment booking for non-emergency medical consultations",
        ],
      },
      {
        name: "2. Ambulance Operator Panel",
        description: "Mobile-responsive driver HUD built for rugged in-vehicle navigation",
        capabilities: [
          "Emergency dispatch distress queue with audio-visual dispatch alert",
          "OSRM routing integration overlaying turn-by-turn routes on OpenStreetMap",
          "GPS telemetry broadcast stream emitting coordinates every 2 seconds",
          "Direct emergency triage handover to incoming hospital trauma staff",
        ],
      },
      {
        name: "3. Hospital Control Panel",
        description: "Emergency room administrative dashboard for trauma coordinators",
        capabilities: [
          "Incoming patient triage queue with live GPS arrival countdown",
          "ICU, oxygen, and emergency bed capacity management",
          "Doctor on-call shift management and surgical team distress alerts",
          "Inter-hospital transfer coordination across Nagpur regional health networks",
        ],
      },
      {
        name: "4. Geospatial Routing & Dispatch Engine",
        description: "Open-source routing stack independent of expensive proprietary API locks",
        capabilities: [
          "Leaflet interactive mapping canvas with high-performance marker clustering",
          "Self-hostable OSRM (Open Source Routing Machine) calculation for fastest driving route",
          "Haversine proximity sorting algorithm matching the closest active ambulance unit",
        ],
      },
    ],
    challenges: [
      {
        challenge: "Sub-Second State Synchronization Across 3 Roles",
        solution:
          "Engineered synchronized event states using Supabase Realtime subscriptions and Express WebSocket listeners so that dispatch changes made by a patient immediately reflect on both the driver's HUD and the hospital's trauma board.",
      },
      {
        challenge: "Reliable Routing Without Expensive Proprietary Maps API Locks",
        solution:
          "Adopted an open-source geospatial stack combining Leaflet, OpenStreetMap tiles, and an OSRM routing server, eliminating prohibitive per-query map billing while maintaining turn-by-turn precision.",
      },
      {
        challenge: "Triage Categorization in Indian Healthcare Realities",
        solution:
          "Structured a multi-tier triage categorization protocol (Red/Immediate, Yellow/Urgent, Green/Non-urgent) that transmits critical clinical notes to trauma centers before the ambulance arrives.",
      },
    ],
    statusBreakdown: {
      implemented: [
        "Patient emergency request flow with Leaflet map visualization",
        "Ambulance driver acceptance and live GPS coordinate broadcasting",
        "Hospital trauma ward bed inventory and incoming emergency table",
        "Node.js & Express REST endpoints with Prisma ORM data modeling",
      ],
      planned: [
        "Doctor tele-consultation video streaming module",
        "Nagpur Municipal Corporation traffic signal green-corridor API integration",
        "Offline SMS fallback protocol when mobile data connectivity drops",
      ],
    },
    status: "Featured Platform",
    featured: true,
  },
  {
    id: "fitmate",
    rank: 3,
    title: "FitMate",
    tagline: "Fitness & Structured Nutrition Management Platform",
    description:
      "A nutrition and workout tracking system built around accurate food databases, Indian and branded food support, and serving-size normalization.",
    fullDescription:
      "FitMate removes guesswork from diet and physical training by offering structured food logging, precision macronutrient calculations, and routine scheduling. Unlike Western-centric fitness applications that fail to recognize Indian dietary staples, FitMate includes comprehensive Indian food items (dal, roti, paneer, regional dishes) alongside branded packaged foods with serving-size normalization.",
    category: "HealthTech",
    coverImage: "/projects/fitmate.svg",
    tags: [
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "Data Analytics",
    ],
    // EDITABLE: Add your verified GitHub repo & Demo URLs below
    githubUrl: "https://github.com/shouryachoure/fitmate",
    demoUrl: "https://fitmate-demo.example.com",
    caseStudyUrl: "/projects/fitmate",
    highlights: [
      "Structured food database with comprehensive Indian regional and branded food support",
      "Calorie and protein tracking with serving-size normalization and raw-to-cooked conversions",
      "Custom diet builder with Diet A/B rotation schedules to prevent diet fatigue",
      "Workout split scheduling and progressive overload exercise tracking",
      "Frictionless user onboarding and dietary target configuration",
    ],
    features: [
      "Indian food database with accurate macro breakdowns per 100g and typical Indian portions (katori, roti, spoon)",
      "Daily caloric and protein adherence rings with micro-nutrient breakdown",
      "Custom Diet Plan Builder with Diet A/B cyclic rotation support",
      "Workout logging interface with set, rep, RPE, and weight tracking",
      "Visual progression analytics charting body weight and training volume trends",
    ],
    challenges: [
      {
        challenge: "Indian Food Portion Normalization",
        solution:
          "Indian cooking varies drastically in oil, portion sizes, and preparation styles. Structured a normalized serving-size algorithm allowing users to log by standard weight (grams) or familiar portion units (katori, piece, bowl) with adjustable oil modifiers.",
      },
      {
        challenge: "Adherence Fatigue & Monotony",
        solution:
          "Engineered a Diet A/B rotation engine where users can switch between two calibrated meal plans with identical macronutrient balances without re-calculating nutrition from scratch.",
      },
    ],
    status: "Active Project",
    featured: true,
  },
  {
    id: "force-fitness",
    rank: 4,
    title: "Force Fitness / Force HQ",
    tagline: "Gym Owner Management & Operations Control Plane",
    description:
      "A targeted operations dashboard answering the gym owner's essential question: 'Mere gym ka paisa, members aur daily operations ka kya status hai?'",
    fullDescription:
      "Force HQ replaces cumbersome notebooks and messy spreadsheets with a centralized operations control plane specifically designed for gym owners and center managers. It provides instant visibility into active memberships, pending dues, cash vs UPI collections, daily walk-in attendance, and renewal forecasting.",
    coreProblem:
      "\"Mere gym ka paisa, members aur daily operations ka kya status hai?\" — Giving owners instant operational clarity in one consolidated dashboard.",
    category: "Operations & SaaS",
    coverImage: "/projects/force-fitness.svg",
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Tailwind CSS",
      "Business Analytics",
    ],
    // EDITABLE: Add your verified GitHub repo & Demo URLs below
    githubUrl: "https://github.com/shouryachoure/force-fitness",
    demoUrl: "https://force-fitness.example.com",
    caseStudyUrl: "/projects/force-fitness",
    highlights: [
      "Owner executive dashboard answering financial, member, and operational health in 5 seconds",
      "Member lifecycle management from trial registration to active membership and renewals",
      "Fee tracking, dues status monitoring, and automated payment reminder generation",
      "Daily facility operations, check-in logs, and peak floor occupancy analytics",
      "Business analytics tracking revenue growth, retention rate, and churn factors",
    ],
    features: [
      "Owner summary metrics: Total Monthly Revenue, Collected vs Pending Dues, Active Member Count",
      "Automated WhatsApp & SMS renewal reminder dispatch for expiring memberships",
      "Configurable membership packages: Monthly, Quarterly, Half-Yearly, and Annual tiers",
      "Access control log tracking member check-ins and operational footfall trends",
      "Financial reports exportable for accounting and tax reconciliation",
    ],
    challenges: [
      {
        challenge: "Rapid Daily Data Entry for Busy Front-Desk Staff",
        solution:
          "Streamlined the member check-in and payment entry flow into a sub-3-click process optimized for high-volume morning and evening rush hours.",
      },
      {
        challenge: "Accurate Payment Dues & Grace Period Tracking",
        solution:
          "Constructed an automated ledger system tracking partial payments, discounts, and grace periods with clear visual status flags (Paid, Partial, Overdue).",
      },
    ],
    status: "Completed",
    featured: true,
  },
  {
    id: "mb-hq",
    rank: 5,
    title: "MB HQ — Midnight Builds HQ",
    tagline: "Outreach & Sales Lead Management Engine",
    description:
      "A tailored lead management and client outreach engine designed to parse leads from PDFs, organize stages, and power WhatsApp outreach workflows.",
    fullDescription:
      "MB HQ serves as the internal sales engine for Midnight Builds. It streamlines the business development lifecycle by importing client prospect rosters from PDF documents, extracting contact details, organizing leads across a visual sales pipeline, and triggering structured WhatsApp outreach communications.",
    category: "Sales & Automation",
    coverImage: "/projects/mb-hq.svg",
    tags: [
      "Next.js",
      "TypeScript",
      "PDF Ingestion",
      "WhatsApp Workflows",
      "Pipeline Kanban",
      "Tailwind CSS",
    ],
    // EDITABLE: Add your verified GitHub repo & Demo URLs below
    githubUrl: "https://github.com/shouryachoure/mb-hq",
    demoUrl: "https://midnightbuildsdev.ai.studio/",
    caseStudyUrl: "/projects/mb-hq",
    highlights: [
      "PDF lead document importing and structured contact detail extraction",
      "Lead organization and categorization across a visual multi-stage sales pipeline",
      "WhatsApp outreach workflows with personalized message templates and follow-up tracking",
      "Full sales pipeline visibility tracking conversion metrics from discovery to closed deal",
      "Follow-up scheduling with SLA reminders to prevent deals from slipping",
    ],
    features: [
      "Automated PDF document parser extracting phone numbers, emails, and company names",
      "Drag-and-drop Pipeline Kanban: Discovered → Qualified → Contacted → Demo → Won",
      "One-click WhatsApp Web / API deep-link generator with pre-filled context templates",
      "Follow-up calendar with notifications for 24h, 48h, and 7-day follow-up touchpoints",
      "Interaction history log documenting notes, quotes, and client feedback",
    ],
    statusBreakdown: {
      implemented: [
        "PDF prospect document uploading and table extraction engine",
        "Pipeline Kanban view with customizable stages and status tags",
        "WhatsApp click-to-chat generator with template variables",
        "Follow-up reminder queue and lead interaction notes log",
      ],
      planned: [
        "WhatsApp Business Cloud API automated webhook integration",
        "CRM email synchronization with bidirectional thread tracking",
        "AI-assisted prospect qualification scoring based on client requirements",
      ],
    },
    status: "Internal Tool",
    featured: true,
  },
];
