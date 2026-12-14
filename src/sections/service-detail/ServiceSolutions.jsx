import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";

import FreightIllustration from "../../components/FreightIllustration";

const serviceOptions = {
  sea: ["fcl", "lcl"],
  road: ["ftl", "ltl"],
  air: ["general", "priority"],
};

function ServiceSolutions({ service }) {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  const options = serviceOptions[service] || [];

  const commonKey = "serviceDetails.common.solutions";
  const translationKey = `serviceDetails.${service}.solutions`;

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
        duration: reducedMotion ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  if (!options.length) return null;

  return (
    <section
      aria-labelledby="service-solutions-heading"
      className="relative isolate overflow-hidden bg-canvas py-10 md:py-12 lg:py-14"
    >
      <div className="site-container">
        {/* Section introduction */}
        <motion.div
          variants={containerVariants}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mb-8 lg:mb-10"
        >
          {/* Section label */}
          <motion.div
            variants={revealVariants}
            className="mb-4 flex items-center gap-3"
          >
            <span className="h-px w-8 shrink-0 bg-accent" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted sm:text-xs">
              {t(`${commonKey}.eyebrow`)}
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h2
            id="service-solutions-heading"
            variants={revealVariants}
            className="font-heading text-[clamp(1.875rem,3.5vw,3rem)] font-bold leading-tight tracking-[-0.04em] text-primary"
          >
            {t(`${commonKey}.titleFirst`)}{" "}
            <span className="font-extrabold text-accent">
              {t(`${commonKey}.titleHighlight`)}
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={revealVariants}
            className="mt-3 max-w-2xl text-sm leading-7 text-muted md:text-base"
          >
            {t(`${commonKey}.description`)}
          </motion.p>
        </motion.div>

        {/* Transportation options */}
        <motion.div
          variants={containerVariants}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-8 md:grid-cols-2 md:gap-10 lg:gap-16"
        >
          {options.map((option, index) => (
            <motion.article
              key={option}
              variants={revealVariants}
              className="group relative border-t border-line pt-5"
            >
              {/* Orange accent line */}
              <span
                aria-hidden="true"
                className="absolute -top-px left-0 h-[2px] w-12 bg-accent transition-all duration-500 group-hover:w-full motion-reduce:transition-none"
              />

              {/* Illustration and number */}
              <div className="relative flex items-center justify-center py-3">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-0 font-heading text-5xl font-extrabold tracking-tighter text-primary/[0.06]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="h-[105px] w-full max-w-[300px] sm:h-[125px]">
                  <FreightIllustration type={option} />
                </div>
              </div>

              {/* Option title */}
              <h3 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-primary md:text-3xl">
                {t(`${translationKey}.${option}.title`)}
              </h3>

              {/* Subtitle */}
              <p className="mt-1 text-sm font-semibold text-primary">
                {t(`${translationKey}.${option}.subtitle`)}
              </p>

              {/* Description */}
              <p className="mt-3 max-w-lg text-sm leading-7 text-muted">
                {t(`${translationKey}.${option}.description`)}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default ServiceSolutions;
