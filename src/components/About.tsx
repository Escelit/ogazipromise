import { Cpu, Layers, ShieldCheck } from "lucide-react";
import { profile } from "@/data/portfolio";

const pillars = [
  {
    icon: Layers,
    title: "Frontend & Backend Engineering",
    description:
      "Strong full-stack execution building responsive UIs, RESTful APIs, and database-backed services using TypeScript, Angular, Next.js, React, NestJS, Express, Python, SQL, and MongoDB.",
  },
  {
    icon: Cpu,
    title: "Electrical & Systems Engineering",
    description:
      "First-Class B.Eng. foundation in power transmission, solar PV system design, MATLAB & Simulink modeling, Arduino/Raspberry Pi hardware, and diagnostic troubleshooting.",
  },
  {
    icon: ShieldCheck,
    title: "Growing in Web3 & Open Source",
    description:
      "Actively learning smart contract development and blockchain architecture on Stellar/Soroban and Rust through hackathons, hands-on builds, and open-source contributions.",
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            01 / About
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Building reliable web applications, APIs, and engineering systems
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile.extendedBio}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="glass-card min-w-0 rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 sm:p-6"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
