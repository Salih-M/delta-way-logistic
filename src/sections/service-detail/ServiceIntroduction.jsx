import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";

function ServiceIntroduction({ service, image, imagePosition = "center" }) {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  const translationKey = `serviceDetails.${service}.introduction`;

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
      y: reducedMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      id="service-introduction"
      aria-labelledby="service-introduction-heading"
      className="relative isolate scroll-mt-28 overflow-hidden bg-surface py-12 md:py-14 lg:py-16"
    >
      <div className="site-container">
        {/* Editorial introduction */}
        <motion.div
          variants={containerVariants}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-8 grid items-center gap-6 lg:mb-10 lg:grid-cols-[1fr_1fr] lg:gap-16 xl:gap-24"
        >
          {/* Left side — Heading */}
          <div className="min-w-0">
            {/* Section label */}
            <motion.div
              variants={revealVariants}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-8 shrink-0 bg-accent" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted sm:text-xs">
                {t(`${translationKey}.eyebrow`)}
              </span>
            </motion.div>

            {/* Main heading */}
            <h2
              id="service-introduction-heading"
              className="font-heading text-[clamp(2rem,4.5vw,4rem)] font-bold leading-[1.1] tracking-[-0.045em] text-primary"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span variants={revealVariants} className="block">
                  {t(`${translationKey}.titleFirst`)}
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-2">
                <motion.span
                  variants={revealVariants}
                  className="block font-extrabold text-accent"
                >
                  {t(`${translationKey}.titleHighlight`)}
                </motion.span>
              </span>
            </h2>
          </div>

          {/* Right side — Description */}
          <div className="min-w-0">
            {/* Main introduction */}
            <motion.p
              variants={revealVariants}
              className="text-base font-medium leading-relaxed text-ink md:text-lg"
            >
              {t(`${translationKey}.introduction`)}
            </motion.p>

            {/* Supporting description */}
            <motion.p
              variants={revealVariants}
              className="mt-4 text-sm leading-7 text-muted md:text-base"
            >
              {t(`${translationKey}.description`)}
            </motion.p>
          </div>
        </motion.div>
        
        {/* Panoramic image */}
        <motion.figure
          initial={reducedMotion ? false : { opacity: 0.5, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: reducedMotion ? 0 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full"
        >
          {/* Image container */}
          <div className="group relative h-[220px] w-full overflow-hidden rounded-xl bg-dark sm:h-[260px] lg:h-[320px]">
            <img
              src={image}
              alt={t(`${translationKey}.imageAlt`)}
              loading="lazy"
              decoding="async"
              style={{
                objectPosition: imagePosition,
              }}
              className="absolute inset-0 block h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.025] motion-reduce:transform-none"
            />

            {/* Subtle bottom gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-dark/25 via-transparent to-transparent"
            />
          </div>

          {/* Image caption */}
          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-muted">
              {t("serviceDetails.common.imageCaption")}
            </span>

            <span className="font-heading text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
              Delta Way Logistics
            </span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

export default ServiceIntroduction;
