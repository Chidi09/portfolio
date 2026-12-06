export const personalData = {
  name: "Nneji Chidi Ben",
  preferredName: "Chidi Ben",
  role: "Full-Stack & Systems Engineer",
  location: "Lagos, Nigeria",
  timezone: "WAT (UTC+1)",
  status: "Backend Developer @ SkyGrid Tech · Open to Select Advisory & Contracts",
  bioHeadline: "Engineering cloud backends, open-source packages & production web platforms.",
  bioDescription:
    "Full-Stack & Systems Engineer currently building Go/AWS Lambda and NestJS microservices at SkyGrid Tech (AWS Advanced Consulting Partner). Author of 89 published packages across crates.io, pub.dev, npm, and pkg.go.dev — including Djangors (43 Rust crates), Bloom Platform (21 Dart/Flutter packages), nextgin, and Spryteo — with 40+ live production websites shipped across the UK, US, and Pan-Africa.",
  aboutDetailed:
    "I am a full-stack and systems engineer focused on cloud backends, framework and compiler design, and production web craft. At SkyGrid Tech, I build and harden Go/AWS Lambda microservices and NestJS backends powering Servease. Beyond enterprise cloud systems, I have shipped 40+ live production websites and platforms on Cloudflare and Vercel, and published 89 open-source packages across four registries: Djangors (43-crate Rust web framework with 33,000+ downloads), Bloom (21-package Dart & Flutter application platform), nextgin (Next.js App Router + pure-Go API & cron runtime), Spryteo (Rust/WASM/MCP raster-to-SVG engine), Crush (native Rust container runtime), and ios-gfx-sim (C++20/Vulkan iOS graphics simulator).",
  email: "chidiisking7@gmail.com",
  github: "https://github.com/Chidi09",
  linkedin: "https://linkedin.com/in/chidi-nneji-b70913377",
  whatsapp: "https://wa.me/+2347019008948",
  twitter: "https://twitter.com/Benimaru177",
  cvUrl: "/Nneji_Chidi_Ben_CV_Fullstack.pdf",
  currentYear: new Date().getFullYear(),
  metrics: [
    { label: "Live Websites & Platforms", value: "40+" },
    { label: "Published Packages", value: "89 Pkgs" },
    { label: "Crate Downloads", value: "33K+" },
    { label: "Client Footprint", value: "UK · US · Africa" }
  ],
  experience: [
    {
      role: "Backend Developer",
      company: "SkyGrid Tech",
      companyUrl: "https://www.skygridtech.org",
      location: "Lagos, Nigeria",
      period: "Oct 2026 — Present",
      current: true,
      description:
        "AWS Advanced Consulting Partner specializing in cloud architecture and digital platforms. Build and harden the Servease Provider Network (SPN), a Go microservice on AWS Lambda (chi, pgx, PostgreSQL via RDS Proxy) processing job.completed events over SQS FIFO for provider tiers, milestone rewards, payout recovery, announcement lifecycles, and WORM integrity guards. Maintain the core Servease NestJS backend (TypeORM, PostgreSQL, Redis, Socket.IO), distributed Lambda rate limiting, auth hardening, CloudFormation IaC, GitHub Actions CI/CD (600+ tests), and React/TypeScript operations dashboards.",
      stack: [
        "Go",
        "AWS Lambda",
        "NestJS",
        "PostgreSQL",
        "SQS FIFO",
        "Redis",
        "TypeORM",
        "CloudFormation",
        "TypeScript"
      ]
    },
    {
      role: "Full-Stack & Systems Engineer",
      company: "Independent Practice & Open Source",
      location: "Lagos, Nigeria",
      period: "2022 — Present",
      description:
        "Architected and deployed 40+ live production websites and full-stack platforms on Cloudflare Workers/Pages and Vercel for UK, US, and Pan-African clients across fintech, logistics, healthcare, hospitality, e-commerce, agriculture, and media. Authored and published 89 open-source packages across crates.io, pub.dev, npm, and pkg.go.dev (Djangors, Bloom, nextgin, Spryteo), plus Crush and ios-gfx-sim.",
      stack: [
        "Next.js",
        "TypeScript",
        "Astro",
        "Rust",
        "Go",
        "Python",
        "FastAPI",
        "Cloudflare Workers",
        "PostgreSQL",
        "Flutter"
      ]
    },
    {
      role: "Lead Developer",
      company: "Finnitrex",
      location: "London, UK (Remote)",
      period: "2024",
      description:
        "Solo-architected and engineered the company's web infrastructure and client-facing portal. Built modular Next.js systems with 98+ Lighthouse scores, sub-second time-to-interactive, international SEO optimization, and automated release pipelines.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"]
    }
  ],
  education: {
    degree: "B.Sc., Computer Science",
    institution: "Crawford University",
    location: "Lagos, Nigeria",
    years: "2021 — 2025",
    focus: "Software Engineering, Distributed Systems & Applied Machine Learning"
  }
};

export const publishedPackages = {
  summary: [
    { count: "58", label: "Rust Crates", registry: "crates.io · 33K+ downloads" },
    { count: "21", label: "Dart & Flutter", registry: "pub.dev · Bloom ecosystem" },
    { count: "9", label: "npm Packages", registry: "npmjs.com · Adapter & NAPI" },
    { count: "1", label: "Go Module", registry: "pkg.go.dev · nextgin stdlib" }
  ],
  ecosystems: [
    {
      id: "djangors-crates",
      name: "Djangors Ecosystem",
      registry: "crates.io",
      version: "v1.1.0",
      badge: "43 Crates",
      stats: "33,000+ total downloads on crates.io",
      description:
        "Batteries-included Rust web framework workspace: compile-time ORM, migrations, auto-admin, auth, sessions, forms, REST, background tasks, Paystack, multi-tenancy, OTP/OAuth/SAML, GraphQL, and gRPC.",
      packages: [
        "djangors",
        "djangors-orm",
        "djangors-db",
        "djangors-admin",
        "djangors-auth",
        "djangors-rest",
        "djangors-forms",
        "djangors-migrations",
        "djangors-contrib-payments",
        "djangors-contrib-tenancy",
        "djangors-cli"
      ],
      registryUrl: "https://crates.io/users/Chidi09",
      docsUrl: "https://djangors.vercel.app/"
    },
    {
      id: "bloom-pubdev",
      name: "Bloom Platform Ecosystem",
      registry: "pub.dev",
      version: "v0.4.x – v0.9.0",
      badge: "21 Packages",
      stats: "Full-stack Dart & Flutter suite",
      description:
        "Opinionated application platform spanning Flutter UI primitives, reactive DOM web SSR/SSG (bloom_js_native), Dart backend server, relational ORM, migrations, DRF-style REST, auth, caching, and CLI codegen.",
      packages: [
        "bloom_framework",
        "bloom_cli",
        "bloom_server",
        "bloom_js_native",
        "bloom_ui",
        "bloom_db",
        "bloom_rest",
        "bloom_auth_server",
        "bloom_admin",
        "bloom_realtime",
        "bloom_storage"
      ],
      registryUrl: "https://pub.dev/packages/bloom_framework",
      docsUrl: "https://bloom-platform-ten.vercel.app/"
    },
    {
      id: "nextgin-pkg",
      name: "nextgin Runtime & Adapter",
      registry: "pkg.go.dev · npmjs.com",
      version: "v0.2.1",
      badge: "Go + npm",
      stats: "Zero external Go deps · ~7.5 MB binary",
      description:
        "Pairs Next.js App Router (RSC, SSR, Server Actions) with a zero-dependency pure-Go net/http API and in-process cron runtime. @nextgin/adapter handles build orchestration, routing, and CLI scaffolding.",
      packages: [
        "@nextgin/adapter",
        "github.com/Chidi09/nextgin",
        "nextgin/cron",
        "nextgin/proxy"
      ],
      registryUrl: "https://www.npmjs.com/package/@nextgin/adapter",
      docsUrl: "https://next-gin.dev/"
    },
    {
      id: "spryteo-native",
      name: "Spryteo & Native Tooling",
      registry: "crates.io · npmjs.com",
      version: "v0.0.2 / v0.1.0",
      badge: "15 Crates + 8 npm",
      stats: "Cross-platform NAPI-rs + MCP + Bridge",
      description:
        "Local-first deterministic raster-to-SVG vectorizer published as 14 modular Rust crates (including spryteo-mcp for AI agents) and 8 NAPI-rs npm binaries across Windows, macOS, and Linux, plus variantrade-bridge.",
      packages: [
        "spryteo",
        "spryteo-core",
        "spryteo-mcp",
        "spryteo-svg",
        "spryteo-linux-x64-gnu",
        "spryteo-darwin-arm64",
        "@chidi09/spryteo-win32-x64-msvc",
        "variantrade-bridge"
      ],
      registryUrl: "https://www.npmjs.com/package/spryteo",
      docsUrl: "https://spryteo.vercel.app/"
    }
  ]
};

export const technicalCompetencies = [
  {
    domain: "Systems & Backend",
    summary: "High-concurrency microservices, serverless Go runtimes, async Rust, and enterprise APIs.",
    skills: [
      "Go (net/http, chi, Gin, pgx)",
      "Rust (Tokio, Hyper)",
      "Python (FastAPI)",
      "Node.js",
      "NestJS",
      "Fastify",
      "C++20 / Vulkan",
      "WebSockets / Socket.IO"
    ]
  },
  {
    domain: "Frontend & Cross-Platform",
    summary: "Precision interfaces, SSR/RSC architectures, edge static sites, and mobile platforms.",
    skills: [
      "TypeScript",
      "React",
      "Next.js (App Router)",
      "Astro",
      "Vue.js / Nuxt.js",
      "Angular / Analog.js",
      "Flutter / Dart",
      "Tailwind CSS",
      "WebAssembly (WASM)"
    ]
  },
  {
    domain: "Cloud, Infrastructure & Payments",
    summary: "Production cloud deployments, CI/CD automation, fintech payment rails, and KYC flows.",
    skills: [
      "AWS (Lambda, SQS, RDS Proxy, CloudFormation)",
      "Cloudflare (Workers, D1, Pages, AI)",
      "Docker",
      "GitHub Actions CI/CD",
      "Vercel",
      "Paystack",
      "Stripe",
      "BVN/NIN KYC"
    ]
  },
  {
    domain: "Data, Protocols & Tooling",
    summary: "Relational modeling, edge SQL, distributed caching, MCP servers, compilers, and Web3.",
    skills: [
      "PostgreSQL",
      "Redis",
      "Supabase",
      "Prisma / TypeORM",
      "MongoDB",
      "SQLite",
      "MCP Server",
      "EVM / Base",
      "AST / Compilers"
    ]
  }
];

export const flagshipProjects = [
  {
    id: "skygrid-spn",
    index: "01",
    title: "SkyGrid Tech — Servease Provider Network",
    category: "Cloud Backend & Distributed Systems",
    year: "2026",
    tagline: "Serverless Go & NestJS microservices powering Servease on AWS.",
    description:
      "At SkyGrid Tech (AWS Advanced Consulting Partner), I build and harden the Servease Provider Network (SPN) Go microservice on AWS Lambda and maintain the core Servease NestJS backend, driving provider tiers, milestone rewards, payout recovery, and fraud controls.",
    architecture: [
      "Go Lambda service (chi, pgx, PostgreSQL via RDS Proxy) consuming job.completed events over SQS FIFO",
      "Distributed per-client rate limiting across Lambda instances and hardened auth/fraud-suspension controls",
      "NestJS core platform integration (TypeORM, Redis, Socket.IO) backed by CloudFormation & 600+ automated tests"
    ],
    tech: ["Go", "AWS Lambda", "SQS FIFO", "NestJS", "PostgreSQL", "CloudFormation"],
    projectUrl: "https://www.skygridtech.org",
    githubUrl: "",
    badge: "Production · AWS Lambda"
  },
  {
    id: "djangors",
    index: "02",
    title: "Djangors",
    category: "Systems & Web Framework",
    year: "2026",
    tagline: "The batteries-included Django-inspired web framework for Rust.",
    description:
      "Engineered a full-featured, modular web framework for Rust comprising 43 published crates on crates.io (33,000+ downloads). Bridges Django developer velocity (ORM, auto-generated admin, migrations, forms, auth, and Paystack payments) with Rust memory safety and single-binary deploys.",
    architecture: [
      "Workspace of 43 modular crates on crates.io built on Tokio and Hyper async runtimes",
      "Compile-time verified ORM query builder preventing runtime schema drift",
      "Auto-generated admin site with audit logging, multi-tenancy scoping, GraphQL/gRPC, and dj CLI"
    ],
    tech: ["Rust", "Tokio", "Hyper", "PostgreSQL", "CLI"],
    projectUrl: "https://djangors.vercel.app/",
    githubUrl: "https://github.com/QUANTORA-ltd/djangors",
    previewImage: "/previews/djangors.png",
    badge: "43 Crates · 33K+ Downloads"
  },
  {
    id: "gardenroom-studio",
    index: "03",
    title: "3D Garden Room Studio",
    category: "Multi-Tenant SaaS & AI",
    year: "2026",
    tagline: "Multi-tenant SaaS, interactive 2D/3D configurator & in-browser website builder.",
    description:
      "Sole engineer architecting a complete multi-tenant SaaS platform for garden-room businesses, backed by 338 automated web tests, 201 shared-schema tests, and 987 API tests.",
    architecture: [
      "Embeddable interactive 2D/3D room configurator for lead capture, real-time enquiry inbox & drag-and-drop pipeline",
      "Custom in-browser website builder with immutable published snapshots, instant rollback & DNS-verified custom domains",
      "Multi-model AI assistant (Anthropic, OpenAI, Google) with streaming responses, signed webhooks & read-only MCP server"
    ],
    tech: ["TypeScript", "Next.js", "3D/Canvas", "Cloudflare", "MCP", "AI SDK"],
    projectUrl: "https://3dgardenroomstudio.com",
    githubUrl: "",
    previewImage: "/previews/3dgardenroomstudio.png",
    badge: "SaaS · 1,526 Tests"
  },
  {
    id: "nextgin",
    index: "04",
    title: "nextgin",
    category: "Full-Stack Framework",
    year: "2026",
    tagline: "Next.js App Router UI paired with a zero-dependency pure-Go API & cron backend.",
    description:
      "Authored an open-source full-stack architecture uniting Next.js React Server Components and App Router with a zero-dependency stdlib net/http Go binary (~7.5 MB) for auth, payments, webhooks, rate limiting, and sub-minute crons.",
    architecture: [
      "Pure-Go stdlib net/http front door and in-process cron scheduler with zero external Go dependencies",
      "Published @nextgin/adapter on npm for Next.js build orchestration, route proxying, and CLI scaffolding",
      "Supports split edge+Go or single-binary self-hosted production deployments"
    ],
    tech: ["Go", "Next.js", "TypeScript", "net/http", "npm"],
    projectUrl: "https://next-gin.dev",
    githubUrl: "https://github.com/Chidi09/nextgin",
    previewImage: "/previews/nextgin.png",
    badge: "Open Source · Go + Next.js"
  },
  {
    id: "bloom",
    index: "05",
    title: "Bloom Platform",
    category: "Mobile & Frameworks",
    year: "2026",
    tagline: "The 21-package opinionated application platform for Dart & Flutter.",
    description:
      "Architected an end-to-end full-stack platform for Dart and Flutter published as 21 packages on pub.dev. Unifies bloom_cli codegen, bloom_ui primitives, bloom_js_native reactive DOM SSR/SSG, Bloom Server relational ORM, and Shorebird OTA updates.",
    architecture: [
      "21 published pub.dev packages covering client state, routing, REST, auth, caching, and admin",
      "bloom_server lightweight relational ORM and migrations running natively on Dart runtime",
      "bloom_js_native reactive Dart web framework for real DOM SSR/SSG alongside Flutter mobile"
    ],
    tech: ["Dart", "Flutter", "bloom_cli", "bloom_server", "Shorebird OTA", "ORM"],
    projectUrl: "https://bloom-platform-ten.vercel.app/",
    githubUrl: "https://github.com/Chidi09/Bloom",
    previewImage: "/previews/bloom.png",
    badge: "21 Packages · pub.dev"
  },
  {
    id: "gazillioncri",
    index: "06",
    title: "Gazillion CRI",
    category: "AI & Communication Intelligence",
    year: "2026",
    tagline: "AI-powered communication recovery intelligence — This could have been an email.",
    description:
      "Sole engineer on the Next.js/React analytics dashboard and FastAPI backend eliminating meeting overload and missed context across Slack, Microsoft Teams, Jira, Gmail, Notion, Zoom, and Google Calendar.",
    architecture: [
      "Real-time event ingestion and sync across Slack, Microsoft Teams, Jira, Gmail, Notion, Zoom & Calendar",
      "Tri-criteria meeting scoring engine evaluating decisions, agendas, and attendee necessity",
      "Executive savings telemetry and automated async task extraction pipeline"
    ],
    tech: ["Next.js", "React", "Python", "FastAPI", "Slack API", "MS Teams", "Tailwind CSS"],
    projectUrl: "https://gazillioncri.com",
    githubUrl: "",
    previewImage: "/previews/gazillioncri.png",
    badge: "Enterprise AI · FastAPI"
  },
  {
    id: "thefemalecycle",
    index: "07",
    title: "The Female Cycle",
    category: "HealthTech & Commerce",
    year: "2026",
    tagline: "Doctor-led women's health platform built on NextGin (Next.js + Go).",
    description:
      "Full-stack platform supporting women from menstruation to menopause: medical research publishing, curated wellness gift packages (Purchase for Purpose), donations, and private e-consultation bookings.",
    architecture: [
      "Built on the nextgin stack: Next.js App Router SSR frontend + pure-Go net/http API & cron backend",
      "End-to-end e-commerce checkout, donation flows, and consultation scheduling with webhook verification",
      "Deployed on Cloudflare Workers with custom domain routing and transactional email delivery"
    ],
    tech: ["Next.js", "Go", "nextgin", "Cloudflare", "TypeScript", "Tailwind CSS"],
    projectUrl: "https://thefemalecycle.org",
    githubUrl: "",
    previewImage: "/previews/thefemalecycle.png",
    badge: "Production · NextGin"
  },
  {
    id: "cliftonvilleplace",
    index: "08",
    title: "Cliftonville Place",
    category: "Hospitality & Edge Platform",
    year: "2026",
    tagline: "Luxury short-let apartment booking & operations platform on Cloudflare Workers + D1.",
    description:
      "Engineered the full-stack hospitality booking platform for Cliftonville Place in GRA Abeokuta, featuring live availability search, apartment catalog, online booking/payments, and analytics on Cloudflare's edge.",
    architecture: [
      "Next.js via OpenNext running on Cloudflare Workers with Cloudflare D1 relational database",
      "Interactive date-range availability engine, guest booking flows, and enquiry management",
      "Automated Google Sheets sync and custom domain edge caching"
    ],
    tech: ["Next.js", "TypeScript", "Cloudflare Workers", "Cloudflare D1", "Tailwind CSS"],
    projectUrl: "https://cliftonvilleplace.com",
    githubUrl: "",
    previewImage: "/previews/cliftonvilleplace.png",
    badge: "Cloudflare Workers + D1"
  },
  {
    id: "spryteo",
    index: "09",
    title: "Spryteo",
    category: "Developer Tooling & WASM",
    year: "2026",
    tagline: "Local-first vectorization engine converting rasters into animateable SVGs.",
    description:
      "Deterministic raster-to-SVG vectorizer generating semantic <g> group trees with stable blake3 content-hashed IDs. Published as 14 Rust crates, 8 cross-platform NAPI-rs npm packages, an in-browser WASM runtime, and an MCP server.",
    architecture: [
      "Deterministic edge-tracing and Bézier curve fitting engine written in core Rust",
      "Compiled to WebAssembly and native NAPI-rs bindings (Windows, macOS, Linux x64/ARM64)",
      "Model Context Protocol (MCP) server integration allowing LLM agents to vectorize assets"
    ],
    tech: ["Rust", "WebAssembly", "NAPI-rs", "MCP", "TypeScript"],
    projectUrl: "https://spryteo.vercel.app",
    githubUrl: "https://github.com/Chidi09/spryteo",
    previewImage: "/previews/spryteo.png",
    badge: "14 Crates · 8 npm · MCP"
  },
  {
    id: "crush",
    index: "10",
    title: "Crush",
    category: "Developer Tooling & Systems",
    year: "2026",
    tagline: "From-scratch container runtime in Rust with native Windows support (No WSL2).",
    description:
      "A fast, lightweight Docker Desktop alternative written in Rust with no daemon bloat and no WSL2 VM overhead on Windows. Run compose stacks like Postgres and Redis with sub-second initialization.",
    architecture: [
      "Native container orchestration (process isolation, image storage, networking, build engine) in Rust",
      "Sub-second startup with minimal idle memory footprint (<150MB)",
      "Developer web dashboard with real-time log streaming and container health telemetry"
    ],
    tech: ["Rust", "Containers", "Docker Compose", "Angular", "Systems"],
    projectUrl: "https://crush-web-six.vercel.app/",
    githubUrl: "https://github.com/Chidi09/crush",
    previewImage: "/previews/crush.png",
    badge: "Rust Runtime · v1.0"
  },
  {
    id: "gogo-ecosystem",
    index: "11",
    title: "GoGo Super-App Ecosystem",
    category: "FinTech & Super-App",
    year: "2026",
    tagline: "Multi-app Nigerian super-app: Go backend, Flutter app, GoGoDrop & Admin portals.",
    description:
      "Architected core Go backend APIs, Next.js web/admin/GoGoDrop storefronts, and Flutter client integrations for a super-app spanning digital wallets, e-commerce, logistics matching, BVN/NIN KYC onboarding, and Agora voice/chat.",
    architecture: [
      "Go backend APIs powering digital wallets, escrow checkout, and logistics dispatch across 774 LGAs",
      "Paystack payment rails, BVN/NIN KYC verification, and Agora real-time voice/chat integration",
      "Suite of Next.js web portals (gogoapp.com.ng, GoGoDrop, Admin) paired with Flutter mobile client"
    ],
    tech: ["Go", "Next.js", "Flutter", "Paystack", "KYC/BVN", "PostgreSQL"],
    projectUrl: "https://gogoapp.com.ng/",
    githubUrl: "",
    previewImage: "/previews/gogoapp.png",
    badge: "Super-App · Go + Flutter"
  },
  {
    id: "variantrade",
    index: "12",
    title: "VarianTrade Engine",
    category: "FinTech & Real-Time Systems",
    year: "2025",
    tagline: "Real-time market odds aggregation and sub-50ms arbitrage engine.",
    description:
      "High-concurrency calculation platform scanning market spreads and odds discrepancies in real time across Python (FastAPI), Go, Node.js, and Rust (variantrade-bridge crate) with an Astro/Next.js web & admin suite.",
    architecture: [
      "Concurrent Go worker pools and Rust bridge consuming live odds over persistent WebSockets",
      "Python/FastAPI mathematical model detecting cross-market spread anomalies with sub-50ms alerts",
      "Dedicated marketing site (variantrades.com) and Next.js operations admin portal (admin.variantrades.com)"
    ],
    tech: ["Go", "Python", "FastAPI", "Rust", "Next.js", "Astro", "PostgreSQL"],
    projectUrl: "https://variantrades.com",
    githubUrl: "",
    previewImage: "/previews/variantrade.png",
    badge: "Sub-50ms Arbitrage"
  }
];

export const allProjects = [
  {
    title: "The Female Cycle",
    category: "Health, Civic & Community",
    year: "2026",
    role: "Full-Stack Engineer",
    tech: ["Next.js", "Go", "nextgin", "Cloudflare", "Tailwind CSS"],
    description:
      "Doctor-led women's health platform featuring medical research, wellness e-commerce, donations, and private e-consultations.",
    projectUrl: "https://thefemalecycle.org",
    githubUrl: "",
    previewImage: "/previews/thefemalecycle.png"
  },
  {
    title: "nextgin",
    category: "Systems & Packages",
    year: "2026",
    role: "Author & Maintainer",
    tech: ["Go", "Next.js", "TypeScript", "net/http", "npm"],
    description:
      "Next.js App Router UI paired with a zero-dependency pure-Go net/http API and in-process cron binary (~7.5 MB).",
    projectUrl: "https://next-gin.dev",
    githubUrl: "https://github.com/Chidi09/nextgin",
    previewImage: "/previews/nextgin.png"
  },
  {
    title: "Cliftonville Place",
    category: "Commerce & Hospitality",
    year: "2026",
    role: "Full-Stack Engineer",
    tech: ["Next.js", "Cloudflare Workers", "Cloudflare D1", "TypeScript"],
    description:
      "Luxury short-let apartment booking platform in GRA Abeokuta with live availability search and edge database.",
    projectUrl: "https://cliftonvilleplace.com",
    githubUrl: "",
    previewImage: "/previews/cliftonvilleplace.png"
  },
  {
    title: "3D Garden Room Studio",
    category: "SaaS & AI",
    year: "2026",
    role: "Sole Architect",
    tech: ["TypeScript", "Next.js", "3D/Canvas", "MCP", "AI SDK"],
    description:
      "Multi-tenant SaaS with embeddable 2D/3D room designer, website builder with custom domains, AI assistant, and 1,526 tests.",
    projectUrl: "https://3dgardenroomstudio.com",
    githubUrl: "",
    previewImage: "/previews/3dgardenroomstudio.png"
  },
  {
    title: "Styled by MO",
    category: "Commerce & Hospitality",
    year: "2026",
    role: "Full-Stack Engineer",
    tech: ["TypeScript", "Cloudflare Workers", "Tailwind CSS", "E-Commerce"],
    description:
      "UK womenswear e-commerce storefront for African print sets, bubus, and occasion dresses deployed on Cloudflare Workers.",
    projectUrl: "https://styledbymo.co.uk",
    githubUrl: "",
    previewImage: "/previews/styledbymo.png"
  },
  {
    title: "All-Smart Agro",
    category: "Corporate & Logistics",
    year: "2026",
    role: "Full-Stack Engineer",
    tech: ["Astro", "Cloudflare Workers", "TypeScript", "Tailwind CSS"],
    description:
      "Corporate and investor platform for All-Smart Agro Nigeria Limited and the National Smart Agro Conference 2026.",
    projectUrl: "https://allsmartagro.com",
    githubUrl: "",
    previewImage: "/previews/allsmartagro.png"
  },
  {
    title: "The Influence Family",
    category: "Health, Civic & Community",
    year: "2026",
    role: "Lead Web Engineer",
    tech: ["Astro", "Cloudflare Workers", "TypeScript", "Tailwind CSS"],
    description:
      "Community and ministry web platform featuring programmes, courses, media archives, and event registration.",
    projectUrl: "https://theinfluencefamily.com",
    githubUrl: "",
    previewImage: "/previews/theinfluencefamily.png"
  },
  {
    title: "316 Clean & Property",
    category: "Corporate & Logistics",
    year: "2026",
    role: "Frontend Engineer",
    tech: ["Astro", "React", "Cloudflare Pages", "Tailwind CSS"],
    description:
      "Commercial property portfolio and facility management website engineered for sub-second edge delivery.",
    projectUrl: "https://316cleanproperty.com",
    githubUrl: "",
    previewImage: "/previews/316cleanproperty.png"
  },
  {
    title: "Team 316 Media Agency",
    category: "Corporate & Logistics",
    year: "2026",
    role: "Full-Stack Engineer",
    tech: ["Astro", "Cloudflare Workers", "Cloudflare D1", "Workers AI"],
    description:
      "Full-service Lagos advertising agency platform featuring Cloudflare D1 contact storage and a Workers AI chat assistant.",
    projectUrl: "https://team316agency.net",
    githubUrl: ""
  },
  {
    title: "DeniqWears",
    category: "Commerce & Hospitality",
    year: "2026",
    role: "Full-Stack Engineer",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "E-Commerce"],
    description:
      "Contemporary womenswear e-commerce store in sizes 10–20 with curated collections shipping across the USA.",
    projectUrl: "https://deniqwears.com",
    githubUrl: "https://github.com/Chidi09/deniqwears",
    previewImage: "/previews/deniqwears.png"
  },
  {
    title: "Garden Rooms For You",
    category: "Commerce & Hospitality",
    year: "2026",
    role: "Full-Stack Engineer",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    description:
      "Bespoke UK insulated garden rooms showcase and consultation platform serving Coventry and the Midlands.",
    projectUrl: "https://gardenroomsforyou.co.uk",
    githubUrl: "",
    previewImage: "/previews/gardenroomsforyou.png"
  },
  {
    title: "Fascord Limited",
    category: "Corporate & Logistics",
    year: "2026",
    role: "Full-Stack Engineer",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Logistics"],
    description:
      "UK global express logistics, freight, and courier services platform with shipment inquiry workflows.",
    projectUrl: "https://www.fascord.co.uk",
    githubUrl: "https://github.com/Chidi09/Fascord",
    previewImage: "/previews/fascord.png"
  },
  {
    title: "OLPDF",
    category: "SaaS & AI",
    year: "2026",
    role: "Author & Full-Stack Engineer",
    tech: ["Next.js", "TypeScript", "AI", "PDF Engine"],
    description:
      "Free AI-powered PDF editor ('Word for PDFs') enabling direct browser document editing and processing.",
    projectUrl: "https://www.olpdf.xyz",
    githubUrl: "https://github.com/Chidi09/olpdf",
    previewImage: "/previews/olpdf.png"
  },
  {
    title: "Quantora",
    category: "Corporate & Logistics",
    year: "2026",
    role: "Founder & Engineer",
    tech: ["React", "Vite", "JavaScript", "Tailwind CSS"],
    description:
      "Precision technology solutions and software engineering studio website.",
    projectUrl: "https://www.quantoratech.com",
    githubUrl: "https://github.com/Chidi09/quantora_website",
    previewImage: "/previews/quantora.png"
  },
  {
    title: "Gazillion CRI",
    category: "SaaS & AI",
    year: "2026",
    role: "Sole Engineer",
    tech: ["Next.js", "React", "Python", "FastAPI", "Tailwind CSS"],
    description:
      "Enterprise communication intelligence platform syncing Slack, MS Teams, Jira, Gmail, Notion, Zoom, and Calendar.",
    projectUrl: "https://gazillioncri.com",
    githubUrl: "",
    previewImage: "/previews/gazillioncri.png"
  },
  {
    title: "GoGo Super-App",
    category: "FinTech & Web3",
    year: "2026",
    role: "Backend & Web Architect",
    tech: ["Go", "Next.js", "Flutter", "Paystack", "KYC/BVN", "PostgreSQL"],
    description:
      "Nigerian super-app spanning digital wallets, KYC onboarding, logistics, and civic commerce across 774 LGAs.",
    projectUrl: "https://gogoapp.com.ng/",
    githubUrl: "",
    previewImage: "/previews/gogoapp.png"
  },
  {
    title: "GoGoDrop",
    category: "Commerce & Hospitality",
    year: "2026",
    role: "Full-Stack Engineer",
    tech: ["Next.js", "TypeScript", "Paystack", "Tailwind CSS"],
    description:
      "Cross-border shopping storefront ('Shop worldwide, pay in Naira') integrated into the GoGo Super-App ecosystem.",
    projectUrl: "https://app.gogoapp.com.ng/",
    githubUrl: "",
    previewImage: "/previews/gogodrop.png"
  },
  {
    title: "NaijaJollof",
    category: "Commerce & Hospitality",
    year: "2026",
    role: "Full-Stack Engineer",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    description:
      "Production food ordering and delivery storefront with real-time tracking operating across Lagos and Ota.",
    projectUrl: "https://jollofnaija.com/",
    githubUrl: "",
    previewImage: "/previews/jollofnaija.png"
  },
  {
    title: "Hebrews Eleven",
    category: "SaaS & AI",
    year: "2026",
    role: "Lead Web Engineer",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    description:
      "UK AI governance consultancy platform featuring the proprietary CLARITY Framework diagnostic.",
    projectUrl: "https://www.hebrewseleven.com/",
    githubUrl: "",
    previewImage: "/previews/hebrewseleven.png"
  },
  {
    title: "Nigeria China Investment Club",
    category: "Corporate & Logistics",
    year: "2026",
    role: "Lead Developer",
    tech: ["React", "Go", "Cloudflare Workers", "Supabase", "Tailwind CSS"],
    description:
      "Bilateral investment portal with trade listings, member onboarding, hybrid payments, and transaction pipelines.",
    projectUrl: "https://nigerianchinainvestmentclub.com",
    githubUrl: "",
    previewImage: "/previews/nigeriachina.png"
  },
  {
    title: "Djangors",
    category: "Systems & Packages",
    year: "2026",
    role: "Framework Author",
    tech: ["Rust", "Tokio", "Hyper", "PostgreSQL", "crates.io"],
    description:
      "Batteries-included Rust web framework (43 crates, 33K+ downloads): ORM, admin, auth, forms, and Paystack.",
    projectUrl: "https://djangors.vercel.app/",
    githubUrl: "https://github.com/QUANTORA-ltd/djangors",
    previewImage: "/previews/djangors.png"
  },
  {
    title: "Bloom Platform",
    category: "Systems & Packages",
    year: "2026",
    role: "Platform Architect",
    tech: ["Dart", "Flutter", "bloom_cli", "pub.dev", "ORM"],
    description:
      "21-package full-stack Dart & Flutter platform: reactive web SSR, Dart backend ORM, UI kit, and Shorebird OTA.",
    projectUrl: "https://bloom-platform-ten.vercel.app/",
    githubUrl: "https://github.com/Chidi09/Bloom",
    previewImage: "/previews/bloom.png"
  },
  {
    title: "Spryteo",
    category: "Systems & Packages",
    year: "2026",
    role: "Author & Architect",
    tech: ["Rust", "WASM", "NAPI-rs", "MCP", "crates.io"],
    description:
      "Local-first vectorization engine (14 crates + 8 npm native packages) turning rasters into semantic, animateable SVGs.",
    projectUrl: "https://spryteo.vercel.app",
    githubUrl: "https://github.com/Chidi09/spryteo",
    previewImage: "/previews/spryteo.png"
  },
  {
    title: "Crush",
    category: "Systems & Packages",
    year: "2026",
    role: "Systems Author",
    tech: ["Rust", "Containers", "Docker Compose", "Angular"],
    description:
      "From-scratch container runtime in Rust with native Windows support (no WSL2) and real-time web dashboard.",
    projectUrl: "https://crush-web-six.vercel.app/",
    githubUrl: "https://github.com/Chidi09/crush",
    previewImage: "/previews/crush.png"
  },
  {
    title: "Varian Language",
    category: "Systems & Packages",
    year: "2026",
    role: "Language Designer",
    tech: ["C", "Compilers", "Actors", "LSP", "Zenith"],
    description:
      "Compiled, concurrent, batteries-included language with runtime, web framework, frontend framework, and LSP.",
    projectUrl: "https://varian-lang.vercel.app/",
    githubUrl: "https://github.com/Chidi09/VarianLang",
    previewImage: "/previews/varianlang.png"
  },
  {
    title: "ios-gfx-sim",
    category: "Systems & Packages",
    year: "2026",
    role: "Systems Author",
    tech: ["C++20", "Vulkan 1.3", "Metal", "CoreAnimation"],
    description:
      "Clean-room C++20/Vulkan 1.3 iOS Graphics, Text, Metal, and CoreAnimation simulator for Linux & Windows.",
    projectUrl: "",
    githubUrl: ""
  },
  {
    title: "EduSchedule",
    category: "EdTech, Media & Portfolios",
    year: "2026",
    role: "Full-Stack Developer",
    tech: ["Vue.js", "Python", "FastAPI", "Tailwind CSS"],
    description:
      "Educational scheduling and academic timetable management system built with Vue.js and FastAPI.",
    projectUrl: "https://edu-schedule-chi.vercel.app/",
    githubUrl: "https://github.com/Chidi09/EduSchedule",
    previewImage: "/previews/eduschedule.png"
  },
  {
    title: "Noir Gallery",
    category: "EdTech, Media & Portfolios",
    year: "2026",
    role: "Frontend Architect",
    tech: ["Nuxt.js", "Vue.js", "Tailwind CSS"],
    description:
      "Minimalist editorial photography and digital art exhibition gallery built with Nuxt.js.",
    projectUrl: "https://noir-gallery-two.vercel.app/",
    githubUrl: "https://github.com/Chidi09/noir-gallery",
    previewImage: "/previews/noirgallery.png"
  },
  {
    title: "Smart District Project",
    category: "Corporate & Logistics",
    year: "2026",
    role: "Frontend Architect",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    description:
      "Smart urban district development showcase and digital masterplan portal.",
    projectUrl: "https://district-10.vercel.app/",
    githubUrl: "",
    previewImage: "/previews/district10.png"
  },
  {
    title: "Robinson Motors",
    category: "Corporate & Logistics",
    year: "2026",
    role: "Web Engineer",
    tech: ["React", "Vite", "Tailwind CSS"],
    description:
      "Global automotive logistics, fleet sourcing, and import/export platform.",
    projectUrl: "https://robinson-motors.vercel.app/",
    githubUrl: "",
    previewImage: "/previews/robinsonmotors.png"
  },
  {
    title: "Great Hope Foundation",
    category: "Health, Civic & Community",
    year: "2026",
    role: "Web Engineer",
    tech: ["React", "Tailwind CSS", "Vercel"],
    description:
      "Humanitarian NGO platform for community outreach, education initiatives, and donor impact.",
    projectUrl: "https://greathopefoundation.vercel.app/",
    githubUrl: "",
    previewImage: "/previews/greathope.png"
  },
  {
    title: "Grace Omotoso Portfolio",
    category: "EdTech, Media & Portfolios",
    year: "2026",
    role: "Web Engineer",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    description:
      "Personal portfolio and case-study showcase for a Data Engineer & AI Specialist.",
    projectUrl: "https://omotoso-portfolio.vercel.app/",
    githubUrl: "",
    previewImage: "/previews/omotoso.png"
  },
  {
    title: "Mary Adelua Portfolio",
    category: "EdTech, Media & Portfolios",
    year: "2026",
    role: "Web Engineer",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    description:
      "Editorial founder portfolio and ventures showcase for Mary Adelua.",
    projectUrl: "https://mary-adelua-portfolio.vercel.app/",
    githubUrl: "",
    previewImage: "/previews/maryadelua.png"
  },
  {
    title: "VarianTrade",
    category: "FinTech & Web3",
    year: "2025",
    role: "Systems Engineer",
    tech: ["Go", "Python", "FastAPI", "Rust", "Next.js", "Astro"],
    description:
      "Real-time sports and trading arbitrage detection engine powered by Go, FastAPI, and Rust with sub-50ms alerts.",
    projectUrl: "https://variantrades.com",
    githubUrl: "",
    previewImage: "/previews/variantrade.png"
  },
  {
    title: "EG Group (Erste Graceland)",
    category: "Corporate & Logistics",
    year: "2025",
    role: "Frontend Engineer",
    tech: ["React", "Vite", "JavaScript", "Tailwind CSS"],
    description:
      "Corporate digital rebrand and multi-sector holdings showcase ('Cultivating Abundance').",
    projectUrl: "https://erstegraceland.net/",
    githubUrl: "https://github.com/Chidi09/Project-EG-Group-World-Class-Rebrand",
    previewImage: "/previews/erstegraceland.png"
  },
  {
    title: "School OS",
    category: "EdTech, Media & Portfolios",
    year: "2025",
    role: "Lead Architect",
    tech: ["Analog.js", "Angular", "TypeScript", "Paystack", "Moodle"],
    description:
      "School management SaaS with automated CGPA, fee ledger, Moodle LMS sync, and report cards.",
    projectUrl: "https://schoolos-peach.vercel.app/",
    githubUrl: "",
    previewImage: "/previews/schoolos.png"
  },
  {
    title: "2-Gees Business",
    category: "Corporate & Logistics",
    year: "2025",
    role: "Web Developer",
    tech: ["React", "Vite", "Tailwind CSS"],
    description:
      "High-conversion business landing page featuring optimized consultation booking flows.",
    projectUrl: "https://2-gees-website.vercel.app/",
    githubUrl: "https://github.com/Chidi09/2GEES-WEBSITE",
    previewImage: "/previews/2gees.png"
  },
  {
    title: "Finnitrex (UK)",
    category: "Corporate & Logistics",
    year: "2024",
    role: "Lead Developer",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    description:
      "Enterprise UK consultancy platform with 98+ Lighthouse scores, sub-second page loads, and custom service catalog.",
    projectUrl: "https://www.finnitrex.com",
    githubUrl: "https://github.com/Chidi09/finnitrex",
    previewImage: "/previews/finnitrex.png"
  },
  {
    title: "SafeMeet Protocol",
    category: "FinTech & Web3",
    year: "2024",
    role: "Full-Stack Architect",
    tech: ["Next.js", "Fastify", "Base", "Flow"],
    description:
      "Non-custodial P2P escrow protocol with smart contracts and QR handshake verification.",
    projectUrl: "https://app.safe-meet.click",
    githubUrl: "https://github.com/Chidi09/safe-meet-web-app"
  },
  {
    title: "Market Circle",
    category: "Commerce & Hospitality",
    year: "2024",
    role: "Frontend Engineer",
    tech: ["Nuxt.js", "Vue.js", "Tailwind CSS", "Stripe", "Laravel API"],
    description:
      "Multi-sided commercial marketplace connecting buyers, sellers, and leaders with Stripe payments.",
    projectUrl: "",
    githubUrl: ""
  },
  {
    title: "SolexPay",
    category: "FinTech & Web3",
    year: "2023",
    role: "Full-Stack Developer",
    tech: ["Analog.js", "Flutter", "Spring Boot", "PostgreSQL"],
    description:
      "Closed-loop digital wallet for student peer-to-peer campus transfers and merchant checkouts.",
    projectUrl: "https://solexpay.com.ng",
    githubUrl: ""
  },
  {
    title: "Anna Digital Academy",
    category: "EdTech, Media & Portfolios",
    year: "2023",
    role: "Full-Stack Developer",
    tech: ["Next.js", "React", "Tailwind CSS"],
    description:
      "Digital incubator portal for early-stage African founders validating business models.",
    projectUrl: "https://www.annadigitalacademy.com/",
    githubUrl: "https://github.com/Chidi09/anna-digital-academy",
    previewImage: "/previews/annadigitalacademy.png"
  },
  {
    title: "Grandkonsul Gardens",
    category: "Commerce & Hospitality",
    year: "2023",
    role: "Frontend Engineer",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    description:
      "Luxury architectural real estate showcase with editorial typography and responsive galleries.",
    projectUrl: "https://grandkonsulgardens.com",
    githubUrl: "https://github.com/Chidi09/Grandkonsul-website",
    previewImage: "/previews/grandkonsul.png"
  },
  {
    title: "Dpee Network",
    category: "Health, Civic & Community",
    year: "2023",
    role: "Web Engineer",
    tech: ["Astro", "React", "Tailwind CSS"],
    description:
      "Community platform for youth education, rehabilitation outreach, and donor tracking.",
    projectUrl: "https://www.dpeenetwork.com/",
    githubUrl: "https://github.com/Chidi09/dpeen-site",
    previewImage: "/previews/dpeenetwork.png"
  },
  {
    title: "Cliftonville Gardens",
    category: "Health, Civic & Community",
    year: "2023",
    role: "Full-Stack Developer",
    tech: ["React", "Vite", "Tailwind CSS"],
    description:
      "Supported living community website for adults (18+) with accessibility-first layouts.",
    projectUrl: "https://www.cliftonvillegardens.com",
    githubUrl: "https://github.com/Chidi09/Clifton-ville-website",
    previewImage: "/previews/cliftonvillegardens.png"
  },
  {
    title: "Cliftonville Farms",
    category: "Commerce & Hospitality",
    year: "2023",
    role: "Frontend Developer",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    description:
      "Digital presence for agricultural operations showcasing sustainable farm produce.",
    projectUrl: "https://www.cliftonvillefarms.com",
    githubUrl: "https://github.com/Chidi09/Clifton-ville-farms",
    previewImage: "/previews/cliftonvillefarms.png"
  },
  {
    title: "Naijas Pride",
    category: "EdTech, Media & Portfolios",
    year: "2023",
    role: "Full-Stack Developer",
    tech: ["Angular", "Fastify", "Tailwind CSS"],
    description:
      "Cultural media and streaming platform celebrating African film, music, books, and archives.",
    projectUrl: "https://naijaspride.com",
    githubUrl: "https://github.com/Chidi09/NaijasPride",
    previewImage: "/previews/naijaspride.png"
  },
  {
    title: "Smart Theming Engine",
    category: "SaaS & AI",
    year: "2023",
    role: "Author",
    tech: ["Python", "Computer Vision", "AI/ML"],
    description:
      "Automated color theory and palette extraction engine generating cohesive UI themes.",
    projectUrl: "",
    githubUrl: "https://github.com/Chidi09/smart-theming-engine"
  },
  {
    title: "Campus Manager",
    category: "EdTech, Media & Portfolios",
    year: "2022",
    role: "Author",
    tech: ["Python", "Flask", "SQLite"],
    description:
      "Campus-wide event scheduler, attendee management, and notification dispatch system.",
    projectUrl: "",
    githubUrl: "https://github.com/Chidi09/campus-event-manager"
  }
];
