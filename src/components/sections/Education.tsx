import { motion } from "framer-motion";
import { GraduationCap, Award, Sparkles } from "lucide-react";
import { education, certifications } from "../../data/content";
import { Section } from "../ui/Section";
import { fadeUp, staggerContainer, viewportOnce } from "../../lib/motion";

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education & Certifications"
      title="Credentials & foundations"
      description="Graduate training in data science, an engineering foundation, and industry certifications across cloud and applied AI."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Education */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-5"
        >
          {education.map((edu) => (
            <motion.div
              key={edu.school}
              variants={fadeUp}
              className="surface surface-hover p-6"
            >
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-accent-soft">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <h3 className="font-display text-base font-semibold text-white">
                      {edu.degree} in {edu.field}
                    </h3>
                    <span className="text-xs font-medium text-zinc-500 sm:whitespace-nowrap">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-accent-soft">{edu.school}</p>
                  <p className="text-sm text-zinc-500">
                    {edu.location}
                    {edu.gpa && (
                      <>
                        <span className="mx-2 text-zinc-700">·</span>
                        <span className="text-zinc-400">GPA {edu.gpa}</span>
                      </>
                    )}
                  </p>

                  {edu.details && (
                    <ul className="mt-4 grid gap-2">
                      {edu.details.map((d, i) => (
                        <li
                          key={i}
                          className="flex gap-2.5 text-sm leading-relaxed text-zinc-400"
                        >
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-accent-soft" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="surface p-6"
        >
          <h3 className="flex items-center gap-2 font-display text-base font-semibold text-white">
            <Award className="h-5 w-5 text-accent-soft" />
            Certifications
          </h3>
          <div className="mt-5 space-y-3">
            {certifications.map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-white/[0.12]"
              >
                <span className="text-sm font-medium text-zinc-200">
                  {c.name}
                </span>
                <span className="text-xs text-zinc-500">{c.issuer}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
