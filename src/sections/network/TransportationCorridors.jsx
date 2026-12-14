import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";

import { Globe2, Network, Route, ArrowUpRight } from "lucide-react";

const corridorItems = [
  {
    id: "international",
    icon: Globe2,
  },
  {
    id: "multimodal",
    icon: Network,
  },
  {
    id: "planning",
    icon: Route,
  },
];

function TransportationCorridors() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  const translationKey = "networkPage.corridors";

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.12,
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
      aria-labelledby="corridors-heading"
      className="relative overflow-hidden bg-white py-12 md:py-16 lg:py-18"
    >
      <div className="site-container">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Left content */}
          <motion.div
            variants={containerVariants}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
          >
            {/* Section label */}
            <motion.div
              variants={revealVariants}
              className="mb-4 flex items-center gap-3"
            >
              <span className="h-px w-8 shrink-0 bg-accent" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted sm:text-xs">
                {t(`${translationKey}.eyebrow`)}
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              id="corridors-heading"
              variants={revealVariants}
              className="font-heading text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[1.1] tracking-[-0.045em] text-primary"
            >
              <span className="block">{t(`${translationKey}.titleFirst`)}</span>

              <span className="block text-accent">
                {t(`${translationKey}.titleHighlight`)}
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={revealVariants}
              className="mt-5 max-w-lg text-sm leading-7 text-muted md:text-base"
            >
              {t(`${translationKey}.description`)}
            </motion.p>

            {/* Contact link */}
            <motion.div variants={revealVariants} className="mt-7">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 border-b border-primary/20 pb-2 text-sm font-semibold text-primary transition-colors duration-300 hover:border-accent hover:text-secondary"
              >
                {t(`${translationKey}.button`)}

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right content — connectivity principles */}
          <motion.div
            variants={containerVariants}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="border-t border-line"
          >
            {corridorItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.id}
                  variants={revealVariants}
                  className="group grid grid-cols-[auto_1fr] items-start gap-4 border-b border-line py-5 sm:gap-6 sm:py-6"
                >
                  {/* Icon */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-canvas text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white sm:h-14 sm:w-14">
                    <Icon size={25} strokeWidth={1.5} aria-hidden="true" />
                  </div>

                  {/* Text content */}
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-heading text-lg font-bold tracking-[-0.025em] text-primary sm:text-xl">
                        {t(`${translationKey}.items.${item.id}.title`)}
                      </h3>

                      <span
                        aria-hidden="true"
                        className="text-xs font-medium tabular-nums text-accent"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                      {t(`${translationKey}.items.${item.id}.description`)}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default TransportationCorridors;
