import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import CartographicWorldMap from "../components/CartographicWorldMap";

function GlobalNetworkSection() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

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

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.12,
      },
    },
  };

  const transportationModes = [
    {
      id: "sea",
      color: "#70ACF5",
    },
    {
      id: "road",
      color: "#E89B3C",
    },
    {
      id: "air",
      color: "#FFFFFF",
    },
  ];

  return (
    <section
      aria-labelledby="network-heading"
      className="relative isolate overflow-hidden bg-dark py-12 text-white md:py-16 lg:py-18"
    >
      {/* Background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 -z-10 h-[650px] w-[650px] -translate-y-1/2 rounded-full bg-secondary/20 blur-[140px]"
      />

      <div className="site-container">
        <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          {/* Left content */}
          <motion.div
            variants={containerVariants}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.25,
            }}
            className="relative z-10 min-w-0"
          >
            {/* Section label */}
            <motion.div
              variants={revealVariants}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-8 shrink-0 bg-accent" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-xs">
                {t("globalNetwork.eyebrow")}
              </span>
            </motion.div>

            {/* Main heading */}
            <h2
              id="network-heading"
              className="font-heading leading-[1.08] tracking-[-0.045em]"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  variants={revealVariants}
                  className="block text-[clamp(2.25rem,4.5vw,4rem)] font-semibold text-white"
                >
                  {t("globalNetwork.titleFirst")}
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-2">
                <motion.span
                  variants={revealVariants}
                  className="block text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold text-accent"
                >
                  {t("globalNetwork.titleHighlight")}
                </motion.span>
              </span>
            </h2>

            {/* Description */}
            <motion.p
              variants={revealVariants}
              className="mt-5 max-w-md text-sm leading-7 text-white/70 md:text-base"
            >
              {t("globalNetwork.description")}
            </motion.p>

            {/* CTA */}
            <motion.div variants={revealVariants} className="mt-7">
              <Link to="/network" className="btn-accent group gap-4">
                {t("globalNetwork.button")}

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right content — cartographic world map */}
          <motion.div
            initial={
              reducedMotion
                ? false
                : {
                    opacity: 0,
                    y: 15,
                  }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative min-w-0"
          >
            {/* Cartographic map preview */}
            <CartographicWorldMap variant="preview" activeMode="all" />

            {/* Transportation legend */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-7">
              {transportationModes.map((mode) => (
                <div key={mode.id} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{
                      backgroundColor: mode.color,
                    }}
                  />

                  <span className="text-xs font-medium text-white/65">
                    {t(`networkPage.interactive.filters.${mode.id}`)}
                  </span>
                </div>
              ))}
            </div>

            {/* Illustrative connections disclaimer */}
            <p className="mx-auto mt-4 max-w-md text-center text-[10px] leading-relaxed text-white/40">
              {t("networkPage.interactive.disclaimer")}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default GlobalNetworkSection;
