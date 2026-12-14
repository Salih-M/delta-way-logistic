import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";

import { Ship, Truck, Plane, ArrowUpRight } from "lucide-react";

const transportationModes = [
  {
    id: "sea",
    icon: Ship,
    label: "services.sea",
    path: "/services/sea-freight",
  },
  {
    id: "road",
    icon: Truck,
    label: "services.road",
    path: "/services/road-freight",
  },
  {
    id: "air",
    icon: Plane,
    label: "services.air",
    path: "/services/air-freight",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function AboutSection() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-surface py-14 md:py-18 lg:py-20">
      {/* Decorative background element */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/[0.025]"
      />

      <div className="site-container relative">
        {/* Main introduction */}
        <motion.div
          variants={containerVariants}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid items-center gap-8 lg:grid-cols-[1fr_0.85fr] lg:gap-20"
        >
          {/* Left content */}
          <div>
            {/* Section label */}
            <motion.div
              variants={revealVariants}
              className="mb-6 flex items-center gap-3"
            >
              <span className="h-0.5 w-8 shrink-0 bg-accent" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted sm:text-xs">
                {t("aboutSection.eyebrow")}
              </span>
            </motion.div>

            {/* Main heading */}
            <h2 className="font-heading text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.045em] text-primary">
              <span className="block overflow-hidden pb-1">
                <motion.span variants={revealVariants} className="block">
                  {t("aboutSection.titleFirst")}
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-1">
                <motion.span variants={revealVariants} className="block">
                  {t("aboutSection.titleSecond")}
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-2">
                <motion.span
                  variants={revealVariants}
                  className="block font-extrabold text-accent"
                >
                  {t("aboutSection.titleHighlight")}
                </motion.span>
              </span>
            </h2>
          </div>

          {/* Right content */}
          <motion.div variants={revealVariants} className="max-w-xl">
            <p className="text-lg font-medium leading-relaxed text-ink md:text-xl">
              {t("aboutSection.description")}
            </p>

            <p className="mt-5 text-sm leading-7 text-muted md:text-base">
              {t("aboutSection.subDescription")}
            </p>

            <Link
              to="/about"
              className="group mt-7 inline-flex items-center gap-4 text-sm font-semibold text-primary transition-colors hover:text-secondary"
            >
              <span>{t("aboutSection.button")}</span>

              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Transportation connection */}
        <motion.div
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative mt-12 border-t border-line pt-10 md:mt-14"
        >
          {/* Animated connection path */}
          <svg
            aria-hidden="true"
            viewBox="0 0 900 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-8 hidden h-24 w-full md:block"
          >
            {/* Subtle background route */}
            <path
              d="M150 50 Q300 -30 450 50 T750 50"
              fill="none"
              stroke="var(--color-line)"
              strokeWidth="1.5"
              strokeDasharray="5 7"
              vectorEffect="non-scaling-stroke"
            />

            {/* Animated route */}
            <motion.path
              d="M150 50 Q300 -30 450 50 T750 50"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              variants={{
                hidden: {
                  pathLength: 0,
                  opacity: 0,
                },
                visible: {
                  pathLength: 1,
                  opacity: 0.7,
                  transition: {
                    duration: reducedMotion ? 0 : 1.5,
                    ease: "easeInOut",
                  },
                },
              }}
            />
          </svg>

          {/* Transportation nodes */}
          <div className="relative grid grid-cols-3 gap-3 md:gap-6">
            {transportationModes.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.id}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 15,
                    },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: reducedMotion ? 0 : 0.5,
                        delay: reducedMotion ? 0 : index * 0.65,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                >
                  <Link
                    to={item.path}
                    className="group flex flex-col items-center text-center"
                  >
                    {/* Icon ring */}
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-accent/25 bg-surface transition-all duration-300 group-hover:border-accent md:h-20 md:w-20">
                      {/* Inner circle */}
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-canvas text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white md:h-16 md:w-16">
                        <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                      </div>

                      {/* Small connection point */}
                      <span
                        aria-hidden="true"
                        className="absolute right-0 top-1 h-2 w-2 rounded-full border-2 border-surface bg-accent md:right-1 md:top-1"
                      />
                    </div>

                    {/* Transportation label */}
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <span className="text-xs font-semibold text-primary transition-colors group-hover:text-secondary md:text-sm">
                        {t(item.label)}
                      </span>

                      <ArrowUpRight
                        size={13}
                        aria-hidden="true"
                        className="hidden shrink-0 text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none md:block"
                      />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutSection;
