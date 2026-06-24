import { Github, Linkedin, BarChart3, ArrowUp } from "lucide-react";
import { profile } from "../../data/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/[0.07] py-10">
      <div className="container-px flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-white">
            {profile.name}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Data Scientist · {profile.location} · © {year}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-accent/40 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn"
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-accent/40 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={profile.links.tableau}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Tableau Public"
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-accent/40 hover:text-white"
          >
            <BarChart3 className="h-4 w-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-1 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-400 transition-colors hover:border-accent/40 hover:text-white"
          >
            Top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
