import { motion } from "framer-motion";
import { Github, ArrowUpRight, Target, Lightbulb, CheckCircle2 } from "lucide-react";
import { projects } from "../../data/content";
import { Section } from "../ui/Section";
import { fadeUp, staggerContainer, viewportOnce } from "../../lib/motion";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title="Case studies, not repositories"
      description="Selected work from across Generative AI, machine learning, forecasting, and analytics engineering, framed by the problem solved and the value delivered."
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-6 lg:grid-cols-2"
      >
        {projects.map((p) => (
          <motion.article
            key={p.name}
            variants={fadeUp}
            className="group surface surface-hover flex flex-col p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-accent-soft">
                  {p.category}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {p.name}
                </h3>
              </div>
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${p.name} on GitHub`}
                className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-all hover:border-accent/40 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed">
              <div className="flex gap-3">
                <Target className="mt-0.5 h-4 w-4 flex-shrink-0 text-zinc-500" />
                <p className="text-zinc-400">
                  <span className="font-medium text-zinc-200">Problem. </span>
                  {p.problem}
                </p>
              </div>
              <div className="flex gap-3">
                <Lightbulb className="mt-0.5 h-4 w-4 flex-shrink-0 text-zinc-500" />
                <p className="text-zinc-400">
                  <span className="font-medium text-zinc-200">Approach. </span>
                  {p.approach}
                </p>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-soft" />
                <p className="text-zinc-400">
                  <span className="font-medium text-zinc-200">Outcome. </span>
                  {p.outcome}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-accent/15 bg-accent/[0.06] px-4 py-3">
              <p className="text-xs font-medium uppercase tracking-wider text-accent-soft">
                Business value
              </p>
              <p className="mt-1 text-sm text-zinc-300">{p.value}</p>
            </div>

            <div className="mt-auto pt-5">
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-accent-soft"
              >
                View on GitHub
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
