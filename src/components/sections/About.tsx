import { motion } from "framer-motion";
import { about, profile } from "../../data/content";
import { ProfileImage } from "../ui/ProfileImage";
import { fadeUp, staggerContainer, viewportOnce } from "../../lib/motion";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="container-px">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Portrait card (Image 2 only) */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="relative mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:mx-0"
          >
            <div className="absolute -inset-3 -z-10 rounded-[28px] bg-gradient-to-br from-accent/20 to-sky-accent/10 blur-2xl" />
            <div className="surface overflow-hidden rounded-3xl p-2 shadow-card">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[1.25rem]">
                <ProfileImage
                  src="/about-photo.jpg"
                  alt={`${profile.name}, portrait`}
                  rounded="3xl"
                  imgClassName="transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>

          {/* Story */}
          <div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
            >
              <span className="eyebrow">
                <span className="h-px w-6 bg-accent/60" aria-hidden />
                About
              </span>
              <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold tracking-tightest text-white sm:text-4xl text-balance">
                {about.lead}
              </h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="mt-6 space-y-4"
            >
              {about.paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  variants={fadeUp}
                  className="text-base leading-relaxed text-zinc-400 text-pretty"
                >
                  {p}
                </motion.p>
              ))}

              <motion.p
                variants={fadeUp}
                className="border-l-2 border-accent/50 pl-4 text-base leading-relaxed text-zinc-200 text-pretty"
              >
                {about.why}
              </motion.p>
            </motion.div>

            <motion.h3
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="mt-10 text-xs font-medium uppercase tracking-[0.2em] text-accent-soft"
            >
              What I bring
            </motion.h3>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="mt-5 grid gap-4 sm:grid-cols-2"
            >
              {about.highlights.map((h) => (
                <motion.div
                  key={h.title}
                  variants={fadeUp}
                  className="surface surface-hover p-5"
                >
                  <h4 className="font-display text-sm font-semibold text-white">
                    {h.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {h.copy}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
