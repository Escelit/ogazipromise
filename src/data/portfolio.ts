export type ProjectCategory =
  | "Full-Stack & Web"
  | "Systems & Engineering"
  | "Web3 & DeFi";

export interface FeaturedProject {
  name: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  language: string;
  techStack: string[];
  highlights: string[];
  repoUrl?: string;
  repoLabel?: string;
  liveUrl?: string;
  badge?: {
    label: string;
    href?: string;
  };
  stars?: number;
}

export interface AdditionalProject {
  name: string;
  language: string;
  description: string;
  repoUrl: string;
}

export interface SkillGroup {
  title: string;
  accent: "cyan" | "indigo" | "emerald" | "violet";
  skills: string[];
}

export interface OpenSourceHighlight {
  name: string;
  description: string;
  repoUrl: string;
  tag: string;
}

export interface TimelineItem {
  period: string;
  role: string;
  organization: string;
  summary: string;
  tags: string[];
}

export const profile = {
  name: "Promise Nnamdi Ogazi",
  handle: "Escelit",
  role: "Full-Stack Software Engineer (Frontend & Backend)",
  location: "Kaduna & Anambra, Nigeria",
  availability: "Open to Software, Fintech & Web3 Roles",
  bio: "First-Class Electrical & Electronics Engineering graduate (B.Eng., First-Class Honours) and Full-Stack Software Engineer with strong frontend and backend skills in TypeScript, Angular, NestJS, Next.js, Express, Python, and SQL—and actively learning and building in Web3 on Stellar.",
  extendedBio:
    "I specialize in building responsive web applications, clean RESTful APIs, and reliable backend systems, grounded in an Electrical & Electronics Engineering background—while actively learning blockchain development through hackathons, personal builds, and open-source contributions.",
  githubUrl: "https://github.com/Escelit",
  email: "ogazipromise81@gmail.com",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/Escelit",
      handle: "@Escelit",
      placeholder: false,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ogazi-promise-3376823b1",
      handle: "Promise Nnamdi Ogazi",
      placeholder: false,
    },
    {
      label: "X (Twitter)",
      href: "https://x.com/ogazi_promise91226",
      handle: "@ogazi_promise91226",
      placeholder: false,
    },
    {
      label: "Telegram",
      href: "https://t.me/Escelit",
      handle: "@Escelit",
      placeholder: false,
    },
  ],
  stats: [
    { label: "Flagship Projects", value: "8+" },
    { label: "Public GitHub Repos", value: "145+" },
    { label: "Engineering Roles", value: "3+ Orgs" },
    { label: "Core Focus", value: "Full-Stack & Systems" },
  ],
} as const;

export const featuredProjects: FeaturedProject[] = [
  {
    name: "OrbitSplit",
    tagline: "Chain- & Stablecoin-Agnostic Group Settlement",
    description:
      "Group expense splitting and deterministic settlement platform on Stellar, combining a Next.js/TypeScript app with Soroban settlement contracts, Soroswap/SDEX liquidity routing, and Circle CCTP V2.",
    category: "Web3 & DeFi",
    language: "TypeScript",
    badge: {
      label: "Stellar Hacks: Full Orbit",
      href: "https://dorahacks.io/hackathon/stellar-hacks-full-orbit/",
    },
    liveUrl: "https://orbitsplit-teal.vercel.app",
    repoUrl: "https://github.com/orbitsplit-labs/orbitsplit",
    techStack: [
      "TypeScript",
      "Next.js",
      "Soroban",
      "Soroswap / SDEX",
      "Circle CCTP V2",
    ],
    highlights: [
      "Deterministic net-balance tracking for teams, DAOs, and travel groups",
      "Multi-asset Stellar routing via Soroswap Aggregator & Horizon SDEX",
      "Cross-chain USDC settlement powered by Circle CCTP V2",
    ],
  },
  {
    name: "Water Credits",
    tagline: "Full-Stack SEP-41 Water Benefit Credits Platform (Organization)",
    description:
      "Full-stack platform for Stellar SEP-41 Volumetric Water Benefit Credits (WRI VWBA v2.0) featuring an Angular 21 + NgRx web app, a NestJS MRV & event-indexer backend, and Soroban commit-reveal smart contracts.",
    category: "Full-Stack & Web",
    language: "TypeScript",
    stars: 10,
    badge: {
      label: "GitHub Org • 3 Repos",
      href: "https://github.com/water-credits",
    },
    repoUrl: "https://github.com/water-credits",
    repoLabel: "View Organization",
    techStack: ["Angular 21", "NgRx", "NestJS", "Rust", "Soroban", "SEP-41"],
    highlights: [
      "water-credits-frontend (Angular 21 + NgRx): watershed telemetry & ESG verification",
      "water-credits-backend (NestJS): WRI VWBA v2.0 MRV engine & event indexer",
      "water-credits-contracts (Rust): SEP-41 & commit-reveal MRV on Stellar",
    ],
  },
  {
    name: "Decentralized Voting System",
    tagline: "Tamper-Resistant Digital Election Platform",
    description:
      "Secure, auditable voting platform built with Angular, NestJS, Python, SQL, and smart contracts—delivering verifiable ballot integrity, role-based access, and transparent transaction processing.",
    category: "Full-Stack & Web",
    language: "TypeScript",
    badge: {
      label: "Final Year Project • FUTO 2024",
    },
    repoUrl: "https://github.com/Escelit/stellar-vote",
    techStack: ["Angular", "NestJS", "Python", "SQL", "Smart Contracts"],
    highlights: [
      "End-to-end ballot auditability & tamper-resistant vote ledger",
      "RESTful APIs with SQL persistence & data integrity checks",
      "Cross-functional academic engineering delivery at FUTO",
    ],
  },
  {
    name: "Solar Power Installation System",
    tagline: "Auxiliary PV & Energy Storage System (FUTO)",
    description:
      "Designed and commissioned a functional solar power installation for the Department of Electrical & Electronics Engineering building—spanning load analysis, component sizing, DC/AC wiring, and commissioning.",
    category: "Systems & Engineering",
    language: "Hardware / PV",
    badge: {
      label: "Departmental Project • FUTO 2023",
    },
    techStack: [
      "Load Analysis",
      "PV Sizing",
      "Inverters & MPPT",
      "DC/AC Wiring",
      "Commissioning",
    ],
    highlights: [
      "Load analysis & system sizing for PV panels, inverters, charge controllers, and batteries",
      "On-site PV mounting, DC/AC wiring, and electrical safety compliance",
      "System testing and commissioning verifying voltage, current, and power output",
    ],
  },
  {
    name: "FrostLedger",
    tagline: "IoT Cold-Chain Telemetry & Integrity Protocol",
    description:
      "Pharmaceutical cold-chain monitoring and integrity platform combining Merkle-batched IoT sensor telemetry, real-time temperature anomaly detection, and automated parametric USDC insurance settlement.",
    category: "Systems & Engineering",
    language: "C#",
    repoUrl: "https://github.com/Escelit/FrostLedger",
    techStack: ["C#", "IoT Telemetry", "Merkle Trees", "Soroban", "USDC"],
    highlights: [
      "Merkle-batched IoT sensor telemetry anchored for tamper-proof audit",
      "Real-time cold-chain excursion & anomaly detection",
      "Automated parametric settlement on threshold breach",
    ],
  },
  {
    name: "PropFi",
    tagline: "Tokenized Real Estate Finance & ZK-KYC",
    description:
      "Full-stack decentralized real estate finance protocol on Stellar Soroban enabling property tokenization, fractional ownership, automated rental income streaming, and equity borrowing gated by ZK-KYC.",
    category: "Web3 & DeFi",
    language: "Rust",
    stars: 7,
    repoUrl: "https://github.com/Escelit/PropFi",
    techStack: ["Rust", "Soroban", "ZK-KYC", "TypeScript", "Next.js"],
    highlights: [
      "Property tokenization & fractionalized ownership shares",
      "Automated rental income streaming & equity borrowing",
      "Jurisdiction-aware compliance gated by ZK-KYC attestations",
    ],
  },
  {
    name: "Kasuwa",
    tagline: "Offline-First QR Payments on Stellar",
    description:
      "Offline-first payment rail enabling customers to pay with signed, expiring QR codes even without cellular signal; merchants verify signatures instantly and settle on-chain later with escrowed allowances.",
    category: "Web3 & DeFi",
    language: "TypeScript",
    repoUrl: "https://github.com/Escelit/Kasuwa",
    techStack: ["TypeScript", "Soroban", "Cryptography", "QR Pay"],
    highlights: [
      "Signed, expiring offline QR payment payloads",
      "Instant merchant-side cryptographic verification",
      "Escrowed allowances capping double-spend risk",
    ],
  },
  {
    name: "astrolabe",
    tagline: "Circom / snarkjs ZK Proofs for Soroban",
    description:
      "Open-source developer toolkit for bringing Groth16/BN254 zero-knowledge proofs from Circom and snarkjs onto Stellar Soroban, complete with canonical format specs, Rust/TypeScript encoders, and a CLI.",
    category: "Web3 & DeFi",
    language: "Rust",
    repoUrl: "https://github.com/Escelit/astrolabe",
    techStack: ["Rust", "TypeScript", "Circom", "Groth16 / BN254", "CLI"],
    highlights: [
      "Canonical Groth16/BN254 proof encoding specification",
      "Dual Rust & TypeScript encoder libraries",
      "Streamlined CLI workflow for contract verification",
    ],
  },
];

export const additionalProjects: AdditionalProject[] = [
  {
    name: "RemitSave",
    language: "Rust",
    description:
      "Diaspora remittance & automated savings platform splitting transfers between mobile money and yield-bearing vaults.",
    repoUrl: "https://github.com/Escelit/RemitSave",
  },
  {
    name: "AgroChain-Africa",
    language: "TypeScript",
    description:
      "Agricultural supply chain & pre-harvest financing platform with harvest tokenization and on-chain credit scoring.",
    repoUrl: "https://github.com/Escelit/AgroChain-Africa",
  },
  {
    name: "Token-Launchpad",
    language: "TypeScript",
    description:
      "Token sale deployment platform with dual-token model, vesting schedules, soft cap protection, and React UI.",
    repoUrl: "https://github.com/Escelit/Token-Launchpad",
  },
  {
    name: "stellar-escrow",
    language: "TypeScript",
    description:
      "Decentralized escrow protocol featuring AI-powered dispute resolution.",
    repoUrl: "https://github.com/Escelit/stellar-escrow",
  },
  {
    name: "stellar-oracle",
    language: "Rust",
    description:
      "Decentralized price oracle implementation for Stellar and Soroban smart contracts.",
    repoUrl: "https://github.com/Escelit/stellar-oracle",
  },
  {
    name: "soroban-legacy",
    language: "Rust",
    description:
      "Trustless Dead Man's Switch for Stellar assets with automated inheritance via Soroban.",
    repoUrl: "https://github.com/Escelit/soroban-legacy",
  },
  {
    name: "LumenRoll",
    language: "JavaScript",
    description:
      "Provably fair decentralized dice application with secure on-chain randomness.",
    repoUrl: "https://github.com/Escelit/LumenRoll",
  },
  {
    name: "soroban-event-listener",
    language: "TypeScript",
    description:
      "Lightweight event listener and indexing utility for monitoring smart contract events.",
    repoUrl: "https://github.com/Escelit/soroban-event-listener",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Full-Stack & Backend",
    accent: "cyan",
    skills: [
      "TypeScript",
      "JavaScript",
      "Python",
      "Angular",
      "NestJS",
      "Express.js",
      "Next.js",
      "React",
      "RESTful APIs",
      "SQL / PostgreSQL",
      "MongoDB",
    ],
  },
  {
    title: "Electrical & Systems Engineering",
    accent: "emerald",
    skills: [
      "MATLAB & Simulink",
      "Arduino IDE",
      "Raspberry Pi",
      "Proteus",
      "System Modeling & Simulation",
      "Circuit Design",
      "Hardware Troubleshooting",
      "Cloud & IT Fundamentals",
    ],
  },
  {
    title: "Web3 & Blockchain (Actively Learning)",
    accent: "indigo",
    skills: [
      "Rust",
      "Stellar",
      "Soroban",
      "Solidity",
      "Circom / snarkjs",
      "Groth16 / BN254",
      "Freighter Wallet",
    ],
  },
  {
    title: "Languages & Engineering Practices",
    accent: "violet",
    skills: [
      "C++",
      "C#",
      "Go",
      "Git & GitHub",
      "Debugging & Testing",
      "Technical Documentation",
      "Analytical Problem Solving",
    ],
  },
];

export const openSourceHighlights: OpenSourceHighlight[] = [
  {
    name: "Pactwright-contracts",
    tag: "Soroban / Escrow",
    description:
      "AI-agent purchase refund escrow contracts on Stellar Soroban with verifier-signed verdicts.",
    repoUrl: "https://github.com/Escelit/Pactwright-contracts",
  },
  {
    name: "stellarhyperion-contracts",
    tag: "Cross-Chain / ITS",
    description:
      "Soroban/Rust and EVM/Solidity routers, rail adapters, and TypeScript SDK for ITS/CCTP routes.",
    repoUrl: "https://github.com/Escelit/stellarhyperion-contracts",
  },
  {
    name: "stellar-footprint-engine",
    tag: "RPC Infrastructure",
    description:
      "Backend engine automating footprint extraction and pre-flight simulation for Soroban transactions.",
    repoUrl: "https://github.com/Escelit/stellar-footprint-engine",
  },
  {
    name: "Veritag",
    tag: "Anti-Counterfeit",
    description:
      "On-chain product authenticity and warranty registry on Stellar Soroban with QR verification.",
    repoUrl: "https://github.com/Escelit/Veritag",
  },
  {
    name: "Soroban-ZK-Std",
    tag: "Protocol 25 / ZK",
    description:
      "Stellar Protocol 25 ZK standard library covering CAP-0074 (BN254) and CAP-0075 (Poseidon).",
    repoUrl: "https://github.com/Escelit/Soroban-ZK-Std",
  },
  {
    name: "Hamplard--contracts",
    tag: "EdTech / Credentials",
    description:
      "Soroban contract splitting enrollment payments and issuing verifiable on-chain certificates.",
    repoUrl: "https://github.com/Escelit/Hamplard--contracts",
  },
  {
    name: "sorowill-contracts",
    tag: "Inheritance / Multisig",
    description:
      "On-chain will creation, check-in mechanism, automatic USDC inheritance, and guardian multisig.",
    repoUrl: "https://github.com/Escelit/sorowill-contracts",
  },
  {
    name: "stellar-web3-toolkit",
    tag: "Drips Wave OSS",
    description:
      "Open-source toolkit supporting Drips Wave contributor incentives and maintainer workflows.",
    repoUrl: "https://github.com/Escelit/stellar-web3-toolkit",
  },
];

export const timeline: TimelineItem[] = [
  {
    period: "April 2025 — April 2026",
    role: "Instructor (Computer Programming) — NYSC",
    organization: "Jedela Educational Services, Kaduna State",
    summary:
      "Designed and delivered structured lesson plans on programming fundamentals (Python, JavaScript, HTML/CSS), built debugging and problem-solving frameworks, and mentored students in software development and digital literacy.",
    tags: ["Python", "JavaScript", "HTML/CSS", "Mentorship", "Debugging"],
  },
  {
    period: "2024 — Present",
    role: "Full-Stack Software Developer",
    organization: "Personal, Hackathon & Open-Source Projects",
    summary:
      "Building full-stack web applications and RESTful APIs with TypeScript, Angular, NestJS, Next.js, and SQL, while actively learning Web3 development through hackathon submissions like OrbitSplit, collaborative work on Water Credits, and open-source contributions.",
    tags: ["TypeScript", "Angular", "NestJS", "Next.js", "Stellar"],
  },
  {
    period: "March 2023 — September 2023",
    role: "Engineering Intern",
    organization: "Transmission Company of Nigeria (TCN), Anambra",
    summary:
      "Performed routine maintenance and diagnostic troubleshooting on critical high-voltage power transmission equipment, contributed to grid performance analysis and safety compliance, and gained direct exposure to national load management.",
    tags: [
      "Power Systems",
      "Diagnostics",
      "Safety Compliance",
      "Grid Operations",
    ],
  },
  {
    period: "March 2020 — November 2020",
    role: "Technical Apprentice",
    organization: "Toobest Technology, Onitsha",
    summary:
      "Diagnosed and repaired computer hardware faults through systematic component-level troubleshooting, and executed software installations, system configurations, and upgrades.",
    tags: ["Hardware Repair", "Diagnostics", "System Setup", "Documentation"],
  },
];

export const education = {
  institution: "Federal University of Technology Owerri (FUTO)",
  degree: "Bachelor of Engineering (B.Eng.) in Electrical and Electronics Engineering",
  period: "September 2018 — October 2024",
  honours: "First-Class Honours",
  award:
    "Dean's Excellence Award — Maintaining First-Class academic standing throughout undergraduate studies",
};

export const certifications = [
  {
    title: "Procurement Management Certification",
    issuer: "CE-SPESS",
    year: "2024",
  },
  {
    title: "MATLAB and Simulink Certification",
    issuer: "MathWorks",
    year: "2023",
  },
  {
    title: "Introduction to MEAN Stack (Full-Stack Development)",
    issuer: "Simplilearn",
    year: "2023",
  },
];

export const memberships = [
  {
    org: "Institute of Electrical and Electronics Engineers (IEEE)",
    status: "Student Member",
  },
  {
    org: "The Nigeria Society of Engineers (NSE)",
    status: "Graduate Member",
  },
  {
    org: "Nigeria Institute of Facilities Engineering Management (NIFENG)",
    status: "Graduate Member (GMNIFENG)",
  },
  {
    org: "International Association of Engineers (IAENG)",
    status: "Member",
  },
];
