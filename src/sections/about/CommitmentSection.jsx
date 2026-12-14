import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";

import { ShieldCheck, Handshake, TrendingUp } from "lucide-react";

const commitments = [
  {
    id: "responsibility",
    icon: ShieldCheck,
  },
  {
    id: "partnership",
    icon: Handshake,
  },
  {
    id: "improvement",
    icon: TrendingUp,
  },
];

function CommitmentSection() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.15,
      },
    },
  };

  const revealVariants = {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      aria-labelledby="commitment-heading"
      className="relative isolate overflow-hidden bg-surface py-10 md:py-12 lg:py-14"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 -z-10 h-[450px] w-[450px] rounded-full bg-primary/[0.025]"
      />

      <div className="site-container">
        {/* Section introduction */}
        <motion.div
          variants={containerVariants}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-8 lg:mb-10"
        >
          {/* Section label */}
          <motion.div
            variants={revealVariants}
            className="mb-4 flex items-center gap-3"
          >
            <span className="h-px w-8 shrink-0 bg-accent" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted sm:text-xs">
              {t("aboutPage.commitment.eyebrow")}
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h2
            id="commitment-heading"
            variants={revealVariants}
            className="font-heading text-[clamp(1.875rem,3.5vw,3rem)] font-bold leading-[1.12] tracking-[-0.04em] text-primary"
          >
            {t("aboutPage.commitment.titleFirst")}{" "}
            <span className="font-extrabold text-accent">
              {t("aboutPage.commitment.titleHighlight")}
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={revealVariants}
            className="mt-4 max-w-xl text-sm leading-7 text-muted md:text-base"
          >
            {t("aboutPage.commitment.description")}
          </motion.p>
        </motion.div>

        {/* Commitment items */}
        <motion.div
          variants={containerVariants}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 md:grid-cols-3 lg:gap-10"
        >
          {commitments.map((item) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.id}
                variants={revealVariants}
                className="group relative border-t border-line pt-6"
              >
                {/* Animated accent border */}
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-[2px] w-10 bg-accent transition-all duration-500 group-hover:w-full motion-reduce:transition-none"
                />

                {/* Icon */}
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-canvas text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-dark">
                  <Icon size={27} strokeWidth={1.6} aria-hidden="true" />
                </div>

                {/* Title */}
                <h3 className="font-heading text-lg font-bold tracking-tight text-primary md:text-xl">
                  {t(`aboutPage.commitment.items.${item.id}.title`)}
                </h3>

                {/* Description */}
                <p className="mt-3 max-w-sm text-sm leading-7 text-muted">
                  {t(`aboutPage.commitment.items.${item.id}.description`)}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default CommitmentSection;
