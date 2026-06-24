import { motion } from "framer-motion";
import { ArrowUpRight, Download, Mail, MapPin, ChevronDown } from "lucide-react";
import { profile, heroStats } from "../../data/content";
import { ProfileImage } from "../ui/ProfileImage";
import { fadeUp, staggerContainer } from "../../lib/motion";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28">
      {/* Ambient background: faint grid + radial glow (restrained, no neon) */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-faint bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)]" />
        <div className="absolute left-1/2 top-[-10%] h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]" />
        <div className="absolute right-[-10%] top-[20%] h-[320px] w-[320px] rounded-full bg-sky-accent/10 blur-[120px]" />
      </div>

      <div className="container-px">
        <div className="grid items-center gap-8 pb-8 pt-2 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:pb-10">
          {/* Left: copy */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="order-2 lg:order-1"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Open to Data Scientist & AI/ML roles
              </span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-base font-medium text-zinc-400"
            >
              Hello there, I'm <span className="text-white">Tarun</span>
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="mt-2 font-display text-4xl font-semibold leading-[1.05] tracking-tightest text-white sm:text-5xl lg:text-[3.4rem] text-balance"
            >
              I build machine learning and AI systems that{" "}
              <span className="bg-gradient-to-r from-accent-soft to-sky-accent bg-clip-text text-transparent">
                teams can trust
              </span>
              .
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-medium text-zinc-300 sm:text-lg"
            >
              <span>Data Scientist</span>
              <span className="text-zinc-600">|</span>
              <span>AI &amp; ML Engineer</span>
              <span className="text-zinc-600">|</span>
              <span>Data Storyteller</span>
              <span className="text-zinc-600">|</span>
              <span>Solutions Builder</span>
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-500"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent-soft" />
                {profile.location}
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-zinc-700 sm:inline-block" />
              <span>{profile.experienceYears} years experience</span>
              <span className="hidden h-1 w-1 rounded-full bg-zinc-700 sm:inline-block" />
              <span>{profile.domains.join(" · ")}</span>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink-950 shadow-glow transition-transform hover:-translate-y-0.5"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={profile.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white transition-all hover:border-accent/40 hover:bg-accent/10"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-zinc-300 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </a>
            </motion.div>
          </motion.div>

          {/* Right: headshot (Image 1 only) */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="order-1 flex justify-center lg:order-2 lg:justify-end"
          >
            <div className="group relative">
              <div className="absolute -inset-6 rounded-full bg-accent/25 blur-3xl transition-all duration-500 group-hover:bg-accent/35" />
              <div className="absolute inset-0 -z-0 rounded-full bg-gradient-to-tr from-accent/40 to-sky-accent/30 blur-md" />
              <div className="relative h-60 w-60 overflow-hidden rounded-full border border-white/15 bg-ink-850 shadow-card transition-transform duration-500 group-hover:scale-[1.02] sm:h-72 sm:w-72 lg:h-80 lg:w-80">
                <ProfileImage
                  src="/hero-headshot.jpg"
                  alt={`${profile.name}, Data Scientist`}
                  rounded="full"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Proof-at-a-glance stat strip */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.04] sm:grid-cols-3"
        >
          {heroStats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="bg-ink-950 px-5 py-5 text-center sm:text-left"
            >
              <div className="font-display text-3xl font-semibold text-white">
                {stat.value}
              </div>
              <div className="mt-1 text-xs leading-snug text-zinc-500">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.4 }}
          className="flex justify-center pb-6 pt-6"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-accent/40 hover:text-white"
          >
            <ChevronDown className="h-5 w-5 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
