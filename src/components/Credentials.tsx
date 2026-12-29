import { Award, BadgeCheck, GraduationCap, Users } from "lucide-react";
import { certifications, education, memberships } from "@/data/portfolio";

export function Credentials() {
  return (
    <section
      id="credentials"
      className="scroll-mt-20 border-t border-slate-800/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
          05 / Education &amp; Credentials
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Academic Background &amp; Certifications
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="glass-card min-w-0 rounded-2xl p-5 sm:p-6 lg:col-span-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex min-w-0 items-start gap-3.5 sm:gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    {education.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cyan-300">
                    {education.degree}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-400">
                    {education.period}
                  </p>
                </div>
              </div>

              <div className="inline-flex shrink-0 items-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 font-mono text-xs font-semibold text-emerald-300">
                {education.honours}
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/20 bg-amber-500/5 px-4 py-3 text-xs text-amber-200 sm:text-sm">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>{education.award}</span>
            </div>
          </div>

          <div className="glass-card min-w-0 rounded-2xl p-5 sm:p-6 lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <BadgeCheck className="h-5 w-5 text-cyan-400" />
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                Certifications
              </h3>
            </div>

            <ul className="mt-5 space-y-4">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-col gap-2 border-b border-slate-800/70 pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-100">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="w-fit shrink-0 rounded-md bg-slate-800/80 px-2.5 py-1 font-mono text-xs text-cyan-300">
                    {cert.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card min-w-0 rounded-2xl p-5 sm:p-6 lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-cyan-400" />
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                Professional Memberships
              </h3>
            </div>

            <ul className="mt-5 space-y-4">
              {memberships.map((item) => (
                <li
                  key={item.org}
                  className="flex flex-col gap-2 border-b border-slate-800/70 pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
                >
                  <p className="min-w-0 text-sm font-medium text-slate-100">
                    {item.org}
                  </p>
                  <span className="w-fit shrink-0 rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] text-indigo-300">
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
