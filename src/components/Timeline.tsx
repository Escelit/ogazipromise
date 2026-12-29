import { timeline } from "@/data/portfolio";

export function Timeline() {
  return (
    <section
      id="journey"
      className="scroll-mt-20 border-t border-slate-800/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
          04 / Experience
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Professional &amp; Engineering Experience
        </h2>

        <div className="relative ml-2 mt-10 space-y-6 border-l border-slate-800 pl-5 sm:ml-0 sm:space-y-8 sm:pl-8">
          {timeline.map((item) => (
            <div key={item.period + item.role} className="relative">
              <span className="absolute -left-[27px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-cyan-400 bg-[#0f172a] shadow-[0_0_10px_rgba(34,211,238,0.6)] sm:-left-[39px]">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              </span>

              <div className="glass-card rounded-2xl p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-cyan-300">
                    {item.period}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {item.organization}
                  </span>
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                  {item.role}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-800/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
