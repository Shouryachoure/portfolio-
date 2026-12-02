import { Project } from "@/types";

export const projectsData: Project[] = [
  {
    id: "cypher-os",
    rank: 1,
    title: "CYPHER OS",
    tagline: "Intelligent AI Assistant & System Interface",
    description:
      "An intelligent AI assistant and system interface focused on voice interaction, multi-model integration, agent orchestration and intelligent automation.",
    problemStatement:
      "Most AI assistants live inside isolated browser chat boxes with single-model lock-in and high turn-around friction, making continuous voice interaction and practical system-level tool execution slow and fragmented.",
    fullDescription:
      "CYPHER OS is an intelligent AI assistant and system interface engineered to unify real-time voice interaction, multi-model LLM routing, agent orchestration, and structured automation. Rather than acting as a single-provider text chatbot, it connects an asynchronous FastAPI orchestration core to bidirectional audio pipelines (LiveKit, Sarvam AI STT, OpenAI TTS) and dynamically selects across Gemini, Groq, and local Ollama runtimes.",
    vision:
      "To build a cohesive intelligent system interface where natural voice interaction feels immediate, tool execution is schema-verified, and model routing adapts cleanly across cloud reasoning, high-speed inference, and offline local execution.",
    category: "AI ENGINEERING",
    wheelCategory: "AI ENGINEERING",
    coverImage: "/projects/cypher-os.svg",
    architectureImage: "/projects/cypher-os-architecture.svg",
    tags: [
      "Python",
      "FastAPI",
      "Gemini",
      "Groq",
      "Ollama",
      "LiveKit",
      "Sarvam AI STT",
      "OpenAI TTS",
      "WebSockets",
      "Agent Orchestration",
    ],
    wheelTags: [
      "Python",
      "FastAPI",
      "Gemini",
      "Groq",
      "Ollama",
      "LiveKit",
      "Sarvam AI STT",
      "OpenAI TTS",
    ],
    githubUrl: "https://github.com/shouryachoure",
    demoUrl: "",
    caseStudyUrl: "/projects/cypher-os",
    highlights: [
      "Real-time voice input transcription and speech synthesis pipeline via Sarvam AI STT, LiveKit, and OpenAI TTS",
      "Multi-model provider routing across Gemini, Groq, and local Ollama runtimes",
      "Asynchronous Python and FastAPI backend core managing stateful sessions and WebSocket event streams",
      "Modular agent orchestration with schema-validated tool execution and task routing",
      "Context memory management with sliding-window session state",
    ],
    architectureLayers: [
      {
        layer: "Voice Input & Output Pipeline",
        description: "Bidirectional real-time audio capture, transcription, and synthesis",
        items: [
          "LiveKit WebRTC transport for continuous voice sessions",
          "Sarvam AI STT for speech-to-text transcription tuned for English and Indian linguistic contexts",
          "OpenAI TTS streaming spoken responses back to the interface",
        ],
      },
      {
        layer: "Asynchronous FastAPI Backend",
        description: "Event-driven Python orchestration runtime coordinating clients and agents",
        items: [
          "FastAPI ASGI service handling WebSocket state synchronization and REST endpoints",
          "Non-blocking async task coordination for long-running automation steps",
          "Typed request/response schemas separating interface events from agent execution",
        ],
      },
      {
        layer: "Agent Orchestration & Memory",
        description: "Intent routing, stateful context tracking, and tool invocation",
        items: [
          "Intent classification router separating conversational turns from tool actions",
          "Session memory buffer maintaining active task state across turns",
          "Structured prompt assembly injecting active tool schemas and system rules",
        ],
      },
      {
        layer: "Multi-Model LLM Grid",
        description: "Provider-agnostic routing layer across cloud and local engines",
        items: [
          "Gemini: Multimodal reasoning and structured multi-step synthesis",
          "Groq: High-throughput inference for responsive dialogue turns",
          "Ollama: Local model execution for offline experimentation and privacy",
        ],
      },
      {
        layer: "System Automation & Tool Dispatch",
        description: "Controlled execution boundary for external APIs and local utilities",
        items: [
          "Schema-validated tool adapters guarding external and local operations",
          "Retry and fallback handlers across external API connectors",
          "Real-time execution logs streamed directly to the operator UI",
        ],
      },
    ],
    challenges: [
      {
        challenge: "End-to-End Voice Pipeline Responsiveness",
        solution:
          "Combined streaming WebRTC transport via LiveKit with fast inference routing and incremental audio playback to reduce perceived turn-taking pauses.",
      },
      {
        challenge: "Multi-Provider Orchestration & Failover",
        solution:
          "Built a unified provider abstraction so the orchestration layer can switch cleanly across Gemini, Groq, and local Ollama endpoints without rewriting downstream logic.",
      },
      {
        challenge: "Safe, Predictable Tool Invocation",
        solution:
          "Enforced strict typed schemas and explicit parameter validation before dispatching any system or workflow action.",
      },
    ],
    statusBreakdown: {
      implemented: [
        "FastAPI asynchronous backend core and WebSocket session manager",
        "Multi-model adapter architecture integrating Gemini, Groq, and Ollama",
        "Voice pipeline design with LiveKit, Sarvam AI STT, and OpenAI TTS",
        "Structured agent tool-routing specifications and interface prototype",
      ],
      planned: [
        "Production hardening of continuous LiveKit WebRTC voice rooms",
        "Expanded local desktop automation connectors via Ollama fallback",
        "End-to-end observability and workflow replay tooling",
      ],
    },
    status: "Flagship",
    featured: true,
  },
  {
    id: "lifelink",
    rank: 2,
    title: "LifeLink",
    tagline: "Emergency Healthcare & Dispatch Coordination Platform",
    description:
      "An emergency healthcare coordination platform connecting patients, hospitals and ambulance operators through location-based services.",
    problemStatement:
      "During critical medical emergencies, fragmented phone coordination between patients, ambulance operators, and receiving hospitals wastes precious transit time and leaves emergency rooms unprepared.",
    fullDescription:
      "LifeLink coordinates emergency response across three interconnected roles: patients requesting assistance, ambulance operators navigating to the scene, and hospitals preparing trauma intake. Designed with Indian urban healthcare realities in mind, it combines location-based discovery and open-source routing (Leaflet, OpenStreetMap, OSRM) with a typed React, Node.js, Express, Prisma, and Supabase backend.",
    vision:
      "To provide an accessible, location-aware emergency coordination backbone that shortens dispatch delays and keeps patients, ambulances, and hospitals synchronized in real time.",
    pilotLocation: "Nagpur, Maharashtra (Design Focus)",
    category: "HEALTHCARE TECHNOLOGY",
    wheelCategory: "HEALTHCARE TECHNOLOGY",
    coverImage: "/projects/lifelink.svg",
    architectureImage: "/projects/lifelink-architecture.svg",
    tags: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Supabase",
      "Prisma",
      "Leaflet",
      "OpenStreetMap",
    ],
    wheelTags: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Supabase",
      "Prisma",
      "Leaflet",
      "OpenStreetMap",
    ],
    githubUrl: "https://github.com/shouryachoure",
    demoUrl: "",
    caseStudyUrl: "/projects/lifelink",
    highlights: [
      "Three coordinated role workflows: Patient interface, Ambulance Operator view, and Hospital control panel",
      "Location-based emergency discovery and live mapping built on Leaflet and OpenStreetMap",
      "One-action SOS request flow capturing patient coordinates and nearest responders",
      "Hospital emergency readiness and bed availability tracking prior to arrival",
      "Typed backend architecture powered by Node.js, Express, Prisma ORM, and Supabase PostgreSQL",
    ],
    ecosystems: [
      {
        name: "1. Patient Interface",
        description: "Focused emergency request flow built for speed under stress",
        capabilities: [
          "Emergency SOS trigger capturing GPS coordinates and location context",
          "Live map view tracking nearby ambulances and active dispatch progress",
          "Nearby hospital directory with emergency contact information and directions",
          "Appointment scheduling support for non-emergency consultations",
        ],
      },
      {
        name: "2. Ambulance Operator View",
        description: "Operational dispatch and navigation interface for field crews",
        capabilities: [
          "Incoming distress queue with pickup location and urgency context",
          "Turn-by-turn route visualization powered by OpenStreetMap and OSRM",
          "Live location updates shared back to the patient and receiving hospital",
          "Pre-arrival status handoff to hospital emergency coordinators",
        ],
      },
      {
        name: "3. Hospital Control Panel",
        description: "Receiving triage dashboard for emergency department readiness",
        capabilities: [
          "Incoming dispatch feed with live arrival tracking",
          "Ward, ICU, and emergency bed availability status management",
          "On-duty specialist visibility for incoming trauma cases",
          "Structured emergency case logging for faster intake handoff",
        ],
      },
      {
        name: "4. Geospatial & Backend Core",
        description: "Open mapping and relational state coordination",
        capabilities: [
          "Leaflet and OpenStreetMap mapping without proprietary per-tile lock-in",
          "Proximity calculation and route geometry handling",
          "Prisma ORM schema modeling with Supabase authentication and PostgreSQL",
        ],
      },
    ],
    challenges: [
      {
        challenge: "Synchronizing State Across Three Distinct Roles",
        solution:
          "Structured shared dispatch state models in PostgreSQL via Prisma alongside Express APIs and Supabase realtime channels so status updates propagate cleanly between patient, ambulance, and hospital views.",
      },
      {
        challenge: "Accessible Geospatial Routing Without Heavy API Costs",
        solution:
          "Paired Leaflet and OpenStreetMap with open routing workflows, avoiding reliance on expensive proprietary mapping APIs while preserving clear interactive navigation.",
      },
      {
        challenge: "Minimal Cognitive Load During High-Stress Flows",
        solution:
          "Designed the patient SOS workflow around clear, high-contrast actions and automatic location capture rather than multi-page forms.",
      },
    ],
    statusBreakdown: {
      implemented: [
        "Patient SOS request workflow and Leaflet + OpenStreetMap visualization",
        "Ambulance operator dispatch queue and active route view",
        "Hospital intake and bed status management interface",
        "Node.js, Express, Prisma ORM, and Supabase data architecture",
      ],
      planned: [
        "Field testing of real-time ETA accuracy under low-bandwidth mobile networks",
        "SMS-based fallback alert channel when mobile data drops",
        "External hospital directory verification workflows",
      ],
    },
    status: "Featured Platform",
    featured: true,
  },
  {
    id: "fitmate",
    rank: 3,
    title: "FITMATE",
    tagline: "Fitness & Structured Nutrition Management Platform",
    description:
      "A fitness and nutrition management platform featuring food logging, structured nutrition data, workout scheduling and personalized tracking.",
    problemStatement:
      "Many nutrition trackers focus heavily on Western packaged foods and inconsistent user-submitted entries, making everyday logging tedious and macro calculations unreliable—especially for Indian home-cooked meals.",
    fullDescription:
      "FITMATE brings structure and clarity to daily nutrition and workout management. Built with React, TypeScript, and Supabase, it centers on clean food logging workflows, normalized serving sizes, structured Indian and branded food nutrition records, Diet A/B rotation scheduling, and workout tracking without clutter.",
    vision:
      "To make consistent nutrition and training tracking practical by pairing accurate, culturally relevant food data with calm, focused daily logging.",
    category: "FITNESS TECHNOLOGY",
    wheelCategory: "FITNESS TECHNOLOGY",
    coverImage: "/projects/fitmate.svg",
    tags: [
      "React",
      "TypeScript",
      "Supabase",
      "Nutrition Data Modeling",
      "Workout Scheduling",
    ],
    wheelTags: ["React", "TypeScript", "Supabase"],
    githubUrl: "https://github.com/shouryachoure",
    demoUrl: "",
    caseStudyUrl: "/projects/fitmate",
    highlights: [
      "Structured food database supporting everyday Indian meals and branded packaged items",
      "Serving-size normalization across grams, household portions, and meal presets",
      "Calorie, protein, carbohydrate, and fat tracking tied to personalized daily targets",
      "Workout split scheduling and exercise progression logging",
      "Supabase authentication and persistent user nutrition/workout records",
    ],
    architectureLayers: [
      {
        layer: "Client Application Layer",
        description: "Responsive React and TypeScript interface built for fast daily check-ins",
        items: [
          "Meal logging flows separated by breakfast, lunch, dinner, and snacks",
          "Interactive portion scaler converting unit quantities into exact macro totals",
          "Weekly workout schedule planner and session completion tracker",
        ],
      },
      {
        layer: "Structured Nutrition Data Model",
        description: "Normalized schemas preventing duplicate or conflicting food records",
        items: [
          "Standardized per-100g baseline nutrients paired with common household serving multipliers",
          "Support for rotational meal templates (Diet A / Diet B) to reduce planning fatigue",
          "Strict TypeScript interfaces validating macro aggregation calculations",
        ],
      },
      {
        layer: "Supabase Backend & Persistence",
        description: "Managed PostgreSQL storage, auth, and user-scoped access policies",
        items: [
          "User-isolated tables for daily food logs, custom meals, and workout splits",
          "Row Level Security enforcing per-user data boundaries",
          "Historical target tracking to support gradual calorie and training adjustments",
        ],
      },
    ],
    features: [
      "Searchable structured food catalog covering Indian staples and branded foods",
      "Serving-size normalization with instant calorie and protein recalculation",
      "Alternating Diet A / Diet B scheduling support for sustainable adherence",
      "Workout routine organizer with exercise sets, reps, and schedule tracking",
      "Clean daily summary highlighting remaining calorie and macronutrient budgets",
    ],
    challenges: [
      {
        challenge: "Normalizing Diverse Indian Portion Sizes",
        solution:
          "Modeled foods around a standardized 100g reference paired with explicit portion mappings (piece, bowl, katori, scoop) so users can log naturally without manual math.",
      },
      {
        challenge: "Reducing Repetitive Daily Logging Friction",
        solution:
          "Introduced structured meal templates and Diet A/B cycling so recurring meals can be logged and adjusted cleanly without rebuilding every day from scratch.",
      },
    ],
    statusBreakdown: {
      implemented: [
        "Core React + TypeScript nutrition logging and macro calculation flows",
        "Structured food schema with serving-size normalization logic",
        "Supabase integration for user profiles, targets, and daily logs",
        "Workout scheduling and daily summary interface",
      ],
      planned: [
        "Expanded regional Indian food database coverage and verified entries",
        "Longitudinal trend visualization for bodyweight vs intake consistency",
        "Custom recipe builder with multi-ingredient yield calculation",
      ],
    },
    status: "In Active Development",
    featured: true,
  },
  {
    id: "force-fitness",
    rank: 4,
    title: "Force Fitness",
    tagline: "Gym Owner Management & Operations Platform",
    description:
      "A gym owner-focused management platform for tracking members, payments, finances and daily operations.",
    coreProblem:
      "\"Mere gym ka paisa, members aur daily operations ka kya status hai?\" — Giving owners instant operational clarity without digging through paper registers or scattered spreadsheets.",
    problemStatement:
      "Independent gym owners frequently manage memberships, fee dues, cash and UPI collections, and renewal follow-ups across paper registers and spreadsheets, making financial leakage and expired memberships hard to spot quickly.",
    fullDescription:
      "Force Fitness is a dedicated gym management and operations platform designed from the gym owner's perspective. It consolidates member lifecycles, fee collection records, pending dues visibility, financial summaries, and daily operational workflows into one structured control plane.",
    vision:
      "To give gym owners immediate, trustworthy visibility into revenue, active members, upcoming renewals, and daily front-desk operations in seconds.",
    category: "GYM MANAGEMENT",
    wheelCategory: "GYM MANAGEMENT",
    coverImage: "/projects/force-fitness.svg",
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Tailwind CSS",
      "Operations Dashboard",
    ],
    wheelTags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "https://github.com/shouryachoure",
    demoUrl: "",
    caseStudyUrl: "/projects/force-fitness",
    highlights: [
      "Owner-first overview surfacing fee collections, dues, and membership status at a glance",
      "Full member lifecycle management from onboarding to plan renewals",
      "Structured payment tracking across cash, UPI, and partial-payment states",
      "Expiry and pending-dues visibility to reduce missed renewals",
      "Daily operational check-in and front-desk management workflows",
    ],
    architectureLayers: [
      {
        layer: "Owner Operations Dashboard",
        description: "High-clarity Next.js interface tailored for rapid front-desk and owner decisions",
        items: [
          "Consolidated financial summary separating collected payments from pending dues",
          "Filterable member directory segmented by Active, Expiring Soon, and Overdue states",
          "Minimal-click payment recording and plan extension workflows",
        ],
      },
      {
        layer: "Membership & Ledger Engine",
        description: "Relational data model keeping plans, invoices, and balances consistent",
        items: [
          "Configurable membership tiers (Monthly, Quarterly, Half-Yearly, Annual)",
          "Immutable payment ledger entries supporting full and partial fee settlements",
          "Automated status derivation from membership start, expiry, and settlement dates",
        ],
      },
      {
        layer: "Daily Operations & Renewal Workflows",
        description: "Front-desk tools replacing manual registers",
        items: [
          "Quick member lookup for daily floor check-ins",
          "Upcoming renewal queue highlighting members needing follow-up",
          "Structured activity history for transparent staff accountability",
        ],
      },
    ],
    features: [
      "Owner overview showing financial collections, dues, and membership health",
      "Member directory with package history, contact details, and plan expiry tracking",
      "Fee payment recording with payment mode categorization (Cash / UPI) and partial-due support",
      "Renewal alert queue for expiring and overdue memberships",
      "Daily operations log designed for fast front-desk usage",
    ],
    challenges: [
      {
        challenge: "Fast Data Entry During Peak Gym Hours",
        solution:
          "Simplified member lookup, check-in, and fee collection flows so front-desk staff can update records in a few clicks without slowing down floor operations.",
      },
      {
        challenge: "Handling Partial Payments & Grace Periods Accurately",
        solution:
          "Built the payment model around explicit ledger entries rather than overwriting single balance fields, preserving clear auditability for owners.",
      },
    ],
    statusBreakdown: {
      implemented: [
        "Owner dashboard layout, member directory, and plan status workflows",
        "Relational schema for membership plans, payment records, and due states",
        "Expiry and renewal filtering views for front-desk operations",
      ],
      planned: [
        "Automated WhatsApp payment receipt and renewal reminder integration",
        "Downloadable monthly financial reconciliation exports",
        "Role-based staff permissions separating front-desk entry from owner analytics",
      ],
    },
    status: "Product Build",
    featured: true,
  },
];
