import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, viewportOnce } from "../../lib/motion";
import { cn } from "../../lib/cn";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
};

/** Standard section wrapper with consistent heading + spacing rhythm. */
export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  align = "left",
}: SectionProps) {
  return (
    <section id={id} className={cn("py-20 sm:py-28", className)}>
      <div className="container-px">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className={cn(
            "max-w-2xl",
            align === "center" && "mx-auto text-center"
          )}
        >
          <span className="eyebrow">
            <span className="h-px w-6 bg-accent/60" aria-hidden />
            {eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tightest text-white sm:text-4xl text-balance">
            {title}
          </h2>
          {description && (
            <p className="mt-4 text-base leading-relaxed text-zinc-400 text-pretty">
              {description}
            </p>
          )}
        </motion.div>

        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}
