import Image from "next/image";
import { ArrowRight, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/data/portfolio";
import profileImg from "../../public/profile.jpeg";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/60 pt-10 pb-14 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200 sm:rounded-full">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                {profile.location}
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-emerald-300">{profile.availability}</span>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>

            <p className="mt-3 bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text font-[family-name:var(--font-display)] text-xl font-semibold text-transparent sm:text-2xl">
              {profile.role}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {profile.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-3.5">
              <a
                href="#projects"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110 sm:w-auto"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
              >
                Get in Touch
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 font-mono text-sm text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
              >
                @{profile.handle}
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="glass-card relative overflow-hidden rounded-2xl p-4 shadow-2xl shadow-cyan-950/20 sm:p-6">
              <div className="mb-5 flex items-center gap-3.5 border-b border-slate-800/80 pb-5 sm:gap-4">
                <div className="shrink-0">
                  <Image
                    src={profileImg}
                    alt={profile.name}
                    width={96}
                    height={96}
                    priority
                    className="h-16 w-16 rounded-2xl object-cover object-[50%_35%] ring-2 ring-cyan-400/35 sm:h-24 sm:w-24"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-[family-name:var(--font-display)] text-base font-bold text-white">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-cyan-300">
                    Full-Stack Engineer (Frontend &amp; Backend)
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-slate-400">
                    @{profile.handle} • First-Class B.Eng.
                  </p>
                </div>
              </div>

              <div className="mb-4 flex items-center justify-between border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-slate-400">
                  escelit.config.ts
                </span>
              </div>

              <pre className="overflow-x-auto font-mono text-[11px] leading-6 text-slate-300 sm:text-[13px]">
                <code>
                  <span className="text-indigo-400">export const</span>{" "}
                  <span className="text-cyan-300">engineer</span> = {"{"}
                  {"\n"}
                  {"  "}degree:{" "}
                  <span className="text-emerald-300">
                    &quot;B.Eng Electrical &amp; Electronics (First-Class)&quot;
                  </span>
                  ,{"\n"}
                  {"  "}fullStack: [
                  <span className="text-amber-200">&quot;TypeScript&quot;</span>,{" "}
                  <span className="text-amber-200">&quot;Angular&quot;</span>,{" "}
                  <span className="text-amber-200">&quot;NestJS&quot;</span>
                  ],{"\n"}
                  {"  "}backendData: [
                  <span className="text-amber-200">&quot;Python&quot;</span>,{" "}
                  <span className="text-amber-200">&quot;SQL&quot;</span>,{" "}
                  <span className="text-amber-200">&quot;MongoDB&quot;</span>
                  ],{"\n"}
                  {"  "}systems: [
                  <span className="text-amber-200">&quot;MATLAB&quot;</span>,{" "}
                  <span className="text-amber-200">&quot;Power&quot;</span>,{" "}
                  <span className="text-amber-200">&quot;IoT&quot;</span>
                  ],{"\n"}
                  {"  "}learningWeb3: [
                  <span className="text-amber-200">&quot;Stellar&quot;</span>,{" "}
                  <span className="text-amber-200">&quot;Soroban&quot;</span>,{" "}
                  <span className="text-amber-200">&quot;Rust&quot;</span>,{" "}
                  <span className="text-amber-200">&quot;Solidity&quot;</span>
                  ],{"\n"}
                  {"}"};
                </code>
              </pre>

              <div className="mt-5 flex items-center gap-2 rounded-xl border border-cyan-500/20 bg-cyan-500/5 px-3.5 py-2.5 text-xs text-cyan-200">
                <Sparkles className="h-4 w-4 shrink-0 text-cyan-300" />
                <span>
                  First-Class B.Eng. • Strong Full-Stack • Actively Learning Web3
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-4">
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-xl p-4 transition-colors sm:px-5 sm:py-4"
            >
              <div className="font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-2xl lg:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-slate-400 sm:text-xs">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
