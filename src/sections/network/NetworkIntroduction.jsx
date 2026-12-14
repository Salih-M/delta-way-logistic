import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";
import { Globe2, ArrowDown } from "lucide-react";

function NetworkIntroduction() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  const translationKey = "networkPage.introduction";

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
        duration: reducedMotion ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const scrollToNetwork = () => {
    document.getElementById("interactive-network")?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      aria-labelledby="network-introduction-heading"
      className="relative overflow-hidden bg-surface py-10 md:py-12 lg:py-14"
    >
      <div className="site-container">
        <motion.div
          variants={containerVariants}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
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

          {/* Main content */}
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16 xl:gap-24">
            {/* Left — Heading */}
            <motion.h2
              id="network-introduction-heading"
              variants={revealVariants}
              className="font-heading text-[clamp(2rem,4.5vw,4rem)] font-bold leading-[1.1] tracking-[-0.045em] text-primary"
            >
              <span className="block">{t(`${translationKey}.titleFirst`)}</span>

              <span className="mt-1 block font-extrabold text-accent">
                {t(`${translationKey}.titleHighlight`)}
              </span>
            </motion.h2>

            {/* Right — Supporting content */}
            <div className="min-w-0">
              <motion.p
                variants={revealVariants}
                className="text-base font-medium leading-relaxed text-ink md:text-lg"
              >
                {t(`${translationKey}.lead`)}
              </motion.p>

              <motion.p
                variants={revealVariants}
                className="mt-4 text-sm leading-7 text-muted md:text-base"
              >
                {t(`${translationKey}.description`)}
              </motion.p>
            </div>
          </div>

          {/* Transition to the interactive map */}
          <motion.div
            variants={revealVariants}
            className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-5 lg:mt-10"
          >
            <div className="flex items-center gap-3">
              <Globe2
                size={22}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0 text-accent"
              />

              <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-primary sm:text-xs">
                {t(`${translationKey}.networkLabel`)}
              </span>
            </div>

            {/* Scroll button */}
            <button
              type="button"
              onClick={scrollToNetwork}
              aria-label={t(`${translationKey}.exploreNetwork`)}
              className="group flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-primary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <ArrowDown
                size={19}
                strokeWidth={1.7}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-0.5 motion-reduce:transform-none"
              />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default NetworkIntroduction;
