import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Download, ArrowUpRight } from "lucide-react";
import { profile } from "../../data/content";
import { fadeUp, staggerContainer, viewportOnce } from "../../lib/motion";

export function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="container-px">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.01] px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          {/* Ambient glow */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-72 w-[680px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
            <div className="absolute inset-0 bg-grid-faint bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_0%,#000_40%,transparent_100%)]" />
          </div>

          <span className="eyebrow justify-center">
            <span className="h-px w-6 bg-accent/60" aria-hidden />
            Contact
          </span>

          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tightest text-white sm:text-[2.6rem] sm:leading-[1.1] text-balance">
            Hiring for data science, ML, or AI? Let's talk.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-400 text-pretty">
            I'm looking for Data Scientist and AI/ML roles where I can own a
            problem from the first question to the thing running in production.
            If that sounds like your team, I'd genuinely like to hear from you.
          </p>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <motion.a
              variants={fadeUp}
              href={profile.links.email}
              aria-label={`Email ${profile.name}`}
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-ink-950 shadow-glow transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              Email Me
            </motion.a>
            <motion.a
              variants={fadeUp}
              href={profile.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-accent/40 hover:bg-accent/10"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </motion.a>
          </motion.div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <span className="h-4 w-px bg-white/10" />
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
            >
              <Github className="h-4 w-4" /> GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
