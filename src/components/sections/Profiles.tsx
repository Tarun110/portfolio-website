import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  BarChart3,
  Code2,
  Terminal,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { profilesList } from "../../data/content";
import type { SocialProfile } from "../../data/content";
import { Section } from "../ui/Section";
import { fadeUp, staggerContainer, viewportOnce } from "../../lib/motion";

const ICONS: Record<SocialProfile["icon"], LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  tableau: BarChart3,
  leetcode: Code2,
  hackerrank: Terminal,
};

function ProfileCard({ p }: { p: SocialProfile }) {
  const Icon = ICONS[p.icon];
  return (
    <motion.a
      href={p.href}
      target="_blank"
      rel="noreferrer noopener"
      variants={fadeUp}
      className="group surface surface-hover flex items-start gap-4 p-5"
    >
      <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-200 transition-colors group-hover:text-accent-soft">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-sm font-semibold text-white">
            {p.label}
          </h3>
          <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-zinc-600 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
        </div>
        <p className="text-xs text-accent-soft">{p.handle}</p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {p.description}
        </p>
      </div>
    </motion.a>
  );
}

export function Profiles() {
  const professional = profilesList.filter((p) => p.group === "professional");
  const coding = profilesList.filter((p) => p.group === "coding");

  return (
    <Section
      id="profiles"
      eyebrow="Technical Profiles"
      title="Where the work lives"
      description="Code, dashboards, and problem-solving, verifiable across every platform."
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 md:grid-cols-3"
      >
        {professional.map((p) => (
          <ProfileCard key={p.label} p={p} />
        ))}
      </motion.div>

      <div className="mt-10">
        <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Coding profiles
        </h3>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-5 sm:grid-cols-2"
        >
          {coding.map((p) => (
            <ProfileCard key={p.label} p={p} />
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
