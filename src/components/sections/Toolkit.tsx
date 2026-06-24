import { motion } from "framer-motion";
import {
  BrainCircuit,
  Sparkles,
  Database,
  Workflow,
  LineChart,
  BarChart3,
  Cloud,
  Server,
  Code2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { toolkit } from "../../data/content";
import { Section } from "../ui/Section";
import { fadeUp, staggerContainer, viewportOnce } from "../../lib/motion";

const ICONS: Record<string, LucideIcon> = {
  "Machine Learning": BrainCircuit,
  "Generative AI": Sparkles,
  "Data Engineering": Database,
  "MLOps & Deployment": Workflow,
  "Analytics & Stats": LineChart,
  "Visualization & BI": BarChart3,
  "Cloud Platforms": Cloud,
  Databases: Server,
  "Programming Languages": Code2,
};

export function Toolkit() {
  return (
    <Section
      id="toolkit"
      eyebrow="Technical Toolkit"
      title="The full stack, end to end"
      description="From experimentation to production: the languages, frameworks, and platforms behind every system I ship."
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {toolkit.map((group) => {
          const Icon = ICONS[group.category] ?? Code2;
          return (
            <motion.div
              key={group.category}
              variants={fadeUp}
              className="surface surface-hover p-6"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-accent-soft">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-sm font-semibold text-white">
                  {group.category}
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
