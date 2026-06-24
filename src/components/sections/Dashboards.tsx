import { motion } from "framer-motion";
import { BarChart3, ArrowUpRight } from "lucide-react";
import { dashboards, profile } from "../../data/content";
import { Section } from "../ui/Section";
import { fadeUp, staggerContainer, viewportOnce } from "../../lib/motion";

export function Dashboards() {
  return (
    <Section
      id="dashboards"
      eyebrow="Tableau & BI"
      title="Dashboards that drive decisions"
      description="Interactive business-intelligence work that turns operational data into decisions leaders can act on, spanning finance, HR, media, and supply chain."
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-6 sm:grid-cols-2"
      >
        {dashboards.map((d) => (
          <motion.a
            key={d.name}
            href={d.link}
            target="_blank"
            rel="noreferrer noopener"
            variants={fadeUp}
            className="group surface surface-hover flex flex-col p-6 sm:p-7"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-accent-soft">
                <BarChart3 className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-zinc-600 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </div>

            <h3 className="mt-5 font-display text-lg font-semibold text-white">
              {d.name}
            </h3>

            <dl className="mt-4 space-y-3 text-sm leading-relaxed">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Business problem
                </dt>
                <dd className="mt-0.5 text-zinc-400">{d.problem}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Insights generated
                </dt>
                <dd className="mt-0.5 text-zinc-400">{d.insight}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-accent-soft">
                  Value delivered
                </dt>
                <dd className="mt-0.5 text-zinc-300">{d.value}</dd>
              </div>
            </dl>

            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              {d.tools.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </motion.a>
        ))}
      </motion.div>

      <div className="mt-8 text-center">
        <a
          href={profile.links.tableau}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white transition-all hover:border-accent/40 hover:bg-accent/10"
        >
          View full Tableau Public profile
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </Section>
  );
}
