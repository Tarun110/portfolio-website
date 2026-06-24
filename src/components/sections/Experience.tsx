import { motion } from "framer-motion";
import { Briefcase, TrendingUp } from "lucide-react";
import { experiences } from "../../data/content";
import { Section } from "../ui/Section";
import { fadeUp, staggerContainer, viewportOnce } from "../../lib/motion";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="My track record of measurable impact"
      description="Five years moving from analytics into production data science, with every role anchored to quantified business outcomes."
    >
      <div className="relative">
        {/* Timeline rail */}
        <div
          className="absolute left-[19px] top-2 bottom-2 hidden w-px bg-gradient-to-b from-accent/40 via-white/10 to-transparent sm:block"
          aria-hidden
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-6"
        >
          {experiences.map((exp) => (
            <motion.article
              key={exp.company}
              variants={fadeUp}
              className="relative sm:pl-16"
            >
              {/* Node marker */}
              <div className="absolute left-0 top-1 hidden h-10 w-10 place-items-center rounded-xl border border-white/10 bg-ink-850 text-accent-soft sm:grid">
                <Briefcase className="h-4 w-4" />
              </div>

              <div className="surface surface-hover p-6 sm:p-7">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {exp.company}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-accent-soft">
                      {exp.role}
                    </p>
                  </div>
                  <div className="text-sm text-zinc-500 sm:text-right">
                    <p className="font-medium text-zinc-300">{exp.period}</p>
                    <p>{exp.location}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {exp.summary}
                </p>

                <ul className="mt-5 grid gap-2.5">
                  {exp.achievements.map((a, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
                      <TrendingUp className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-soft" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                  {exp.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
