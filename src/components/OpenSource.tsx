import { ArrowUpRight, GitFork } from "lucide-react";
import { openSourceHighlights, profile } from "@/data/portfolio";

export function OpenSource() {
  return (
    <section
      id="open-source"
      className="scroll-mt-20 border-t border-slate-800/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              06 / Open Source &amp; Ecosystem
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Open-Source &amp; Drips Wave Contributions
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
              Learning in public and contributing to open-source repositories
              across full-stack developer tooling, backend indexers, and
              Stellar/Soroban smart contracts.
            </p>
          </div>

          <a
            href={`${profile.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
          >
            <GitFork className="h-4 w-4 text-cyan-400" />
            View GitHub Contributions
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {openSourceHighlights.map((item) => (
            <a
              key={item.name}
              href={item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group flex flex-col justify-between rounded-xl p-5 transition-all hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-slate-800/90 px-2 py-0.5 font-mono text-[10px] font-medium text-cyan-300">
                    {item.tag}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover:text-cyan-300" />
                </div>
                <h3 className="mt-3 font-mono text-sm font-semibold text-white group-hover:text-cyan-300">
                  {item.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
