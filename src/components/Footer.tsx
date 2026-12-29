import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/70 bg-[#0b1120] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-xs text-slate-500 sm:flex-row sm:px-6 sm:text-left">
        <p>
          © 2026 {profile.name} (
          <span className="font-mono text-slate-400">{profile.handle}</span>).
        </p>

        <div className="flex items-center gap-5">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-cyan-300"
          >
            GitHub
          </a>
          <a href="#projects" className="transition-colors hover:text-cyan-300">
            Projects
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-cyan-300"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
