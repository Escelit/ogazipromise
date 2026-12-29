import { skillGroups } from "@/data/portfolio";

const accentStyles = {
  cyan: "border-cyan-500/25 bg-cyan-500/10 text-cyan-200",
  indigo: "border-indigo-500/25 bg-indigo-500/10 text-indigo-200",
  emerald: "border-emerald-500/25 bg-emerald-500/10 text-emerald-200",
  violet: "border-violet-500/25 bg-violet-500/10 text-violet-200",
};

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-slate-800/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
          03 / Tech Stack
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Software, Hardware &amp; Systems Stack
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
          Strongest in frontend and backend full-stack development (TypeScript,
          Angular, NestJS, Next.js, Python, SQL), backed by electrical systems
          tools and active hands-on learning in Web3.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="glass-card min-w-0 rounded-2xl p-5 sm:p-6">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium ${accentStyles[group.accent]}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
