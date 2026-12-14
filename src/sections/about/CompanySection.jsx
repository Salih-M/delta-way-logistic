import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";
import { Globe2 } from "lucide-react";

import CompanyImage from "../../assets/images/about/about_company.webp";

function CompanySection() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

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
      y: reducedMotion ? 0 : 25,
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

  return (
    <section
      aria-labelledby="company-heading"
      className="relative isolate overflow-hidden bg-surface py-14 md:py-18 lg:py-20"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 top-0 -z-10 h-[550px] w-[550px] rounded-full bg-primary/[0.025]"
      />

      <div className="site-container">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 xl:gap-24">
          {/* Left side — Company introduction */}
          <motion.div
            variants={containerVariants}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            className="min-w-0"
          >
            {/* Section label */}
            <motion.div
              variants={revealVariants}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-8 shrink-0 bg-accent" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted sm:text-xs">
                {t("aboutPage.company.eyebrow")}
              </span>
            </motion.div>

            {/* Main heading */}
            <h2
              id="company-heading"
              className="font-heading text-[clamp(2.25rem,4.5vw,4rem)] font-bold leading-[1.1] tracking-[-0.045em] text-primary"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span variants={revealVariants} className="block">
                  {t("aboutPage.company.titleFirst")}
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-2">
                <motion.span
                  variants={revealVariants}
                  className="block font-extrabold text-accent"
                >
                  {t("aboutPage.company.titleHighlight")}
                </motion.span>
              </span>
            </h2>

            {/* Main introduction */}
            <motion.p
              variants={revealVariants}
              className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-ink md:text-xl"
            >
              {t("aboutPage.company.introduction")}
            </motion.p>

            {/* Company description */}
            <motion.p
              variants={revealVariants}
              className="mt-5 max-w-2xl text-sm leading-7 text-muted md:text-base"
            >
              {t("aboutPage.company.description")}
            </motion.p>

            <motion.p
              variants={revealVariants}
              className="mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base"
            >
              {t("aboutPage.company.subDescription")}
            </motion.p>

            {/* Company focus */}
            <motion.div
              variants={revealVariants}
              className="mt-8 flex items-center gap-4 border-t border-line pt-6"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas text-accent md:h-16 md:w-16">
                <Globe2 size={30} strokeWidth={1.5} aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-heading text-base font-bold text-primary md:text-lg">
                  {t("aboutPage.company.highlight.title")}
                </h3>

                <p className="mt-1 text-sm text-muted">
                  {t("aboutPage.company.highlight.description")}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side — Company image */}
          <motion.div
            initial={
              reducedMotion
                ? false
                : {
                    opacity: 0,
                    x: 30,
                  }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative isolate"
          >
            {/* Decorative frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-3 -z-10 hidden h-full w-full rounded-xl border border-line lg:block"
            />

            {/* Main image */}
            <div className="group relative h-[360px] overflow-hidden rounded-xl bg-dark sm:h-[440px] lg:h-[540px]">
              <img
                src={CompanyImage}
                alt={t("aboutPage.company.imageAlt")}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-105 motion-reduce:transform-none"
              />

              {/* Subtle gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-dark/20 via-transparent to-transparent"
              />

              {/* Bottom decorative accent */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-1 w-24 bg-accent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default CompanySection;
