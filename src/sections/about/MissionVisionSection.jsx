import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";
import { Target, Telescope } from "lucide-react";

function MissionGraphic({ reducedMotion }) {
  return (
    <svg viewBox="0 0 400 100" aria-hidden="true" className="h-auto w-full">
      {/* Decorative target rings */}
      {[18, 30, 42].map((radius) => (
        <circle
          key={radius}
          cx="340"
          cy="50"
          r={radius}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="1"
          opacity="0.1"
        />
      ))}

      {/* Background path */}
      <path
        d="M10 50 H340"
        fill="none"
        stroke="var(--color-line)"
        strokeWidth="1.5"
        strokeDasharray="5 7"
      />

      {/* Animated path */}
      <motion.path
        d="M10 50 H340"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={reducedMotion ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: reducedMotion ? 0 : 1.6,
          delay: reducedMotion ? 0 : 0.3,
          ease: "easeInOut",
        }}
      />

      {/* Starting point */}
      <circle cx="10" cy="50" r="4" fill="var(--color-accent)" />

      {/* Destination point */}
      <motion.circle
        cx="340"
        cy="50"
        r="6"
        fill="var(--color-accent)"
        initial={reducedMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.4,
          delay: reducedMotion ? 0 : 1.8,
        }}
      />
    </svg>
  );
}

function VisionGraphic({ reducedMotion }) {
  const points = [
    [10, 85],
    [90, 62],
    [165, 72],
    [245, 35],
    [370, 12],
  ];

  return (
    <svg viewBox="0 0 400 100" aria-hidden="true" className="h-auto w-full">
      {/* Horizontal grid */}
      {[20, 40, 60, 80].map((y) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="400"
          y2={y}
          stroke="white"
          strokeWidth="1"
          opacity="0.06"
        />
      ))}

      {/* Vertical grid */}
      {[50, 100, 150, 200, 250, 300, 350].map((x) => (
        <line
          key={x}
          x1={x}
          y1="0"
          x2={x}
          y2="100"
          stroke="white"
          strokeWidth="1"
          opacity="0.06"
        />
      ))}

      {/* Animated progress path */}
      <motion.path
        d="M10 85 L90 62 L165 72 L245 35 L370 12"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reducedMotion ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: reducedMotion ? 0 : 1.6,
          delay: reducedMotion ? 0 : 0.3,
          ease: "easeInOut",
        }}
      />

      {/* Connection points */}
      {points.slice(0, -1).map(([x, y], index) => (
        <motion.circle
          key={x}
          cx={x}
          cy={y}
          r="3.5"
          fill="var(--color-accent)"
          initial={reducedMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.3,
            delay: reducedMotion ? 0 : 0.3 + index * 0.4,
          }}
        />
      ))}

      {/* Arrow */}
      <motion.path
        d="M356 3 L370 12 L360 24"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reducedMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.4,
          delay: reducedMotion ? 0 : 1.8,
        }}
      />
    </svg>
  );
}

function MissionVisionSection() {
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
        duration: reducedMotion ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      aria-labelledby="mission-vision-heading"
      className="relative isolate overflow-hidden bg-canvas py-10 md:py-12 lg:py-14"
    >
      <div className="site-container">
        {/* Section introduction */}
        <motion.div
          variants={containerVariants}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-7 lg:mb-9"
        >
          {/* Section label */}
          <motion.div
            variants={revealVariants}
            className="mb-4 flex items-center gap-3"
          >
            <span className="h-px w-8 shrink-0 bg-accent" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted sm:text-xs">
              {t("aboutPage.missionVision.eyebrow")}
            </span>
          </motion.div>

          {/* Main heading */}
          <h2
            id="mission-vision-heading"
            className="font-heading text-[clamp(1.875rem,3.5vw,3rem)] font-bold leading-[1.12] tracking-[-0.04em] text-primary"
          >
            <motion.span variants={revealVariants}>
              {t("aboutPage.missionVision.titleFirst")}
            </motion.span>{" "}
            <motion.span
              variants={revealVariants}
              className="font-extrabold text-accent"
            >
              {t("aboutPage.missionVision.titleHighlight")}
            </motion.span>
          </h2>
        </motion.div>

        {/* Mission and Vision panels */}
        <motion.div
          variants={containerVariants}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-4 md:grid-cols-2 lg:gap-6"
        >
          {/* Mission */}
          <motion.article
            variants={revealVariants}
            className="group relative isolate flex flex-col overflow-hidden rounded-xl border border-line bg-surface p-5 sm:p-6 lg:p-7"
          >
            {/* Decorative number */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-2 -z-10 font-heading text-[85px] font-extrabold leading-none tracking-tighter text-primary/[0.04] lg:text-[110px]"
            >
              01
            </span>

            {/* Icon and heading */}
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-dark md:h-14 md:w-14">
                <Target size={27} strokeWidth={1.5} aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">
                  {t("aboutPage.missionVision.mission.label")}
                </span>

                <h3 className="mt-1 font-heading text-2xl font-bold tracking-tight text-primary lg:text-3xl">
                  {t("aboutPage.missionVision.mission.title")}
                </h3>
              </div>
            </div>

            {/* Description */}
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted md:text-base">
              {t("aboutPage.missionVision.mission.description")}
            </p>

            {/* Compact animated graphic */}
            <div className="mt-auto pt-4 [&>svg]:h-16 [&>svg]:w-full">
              <MissionGraphic reducedMotion={reducedMotion} />
            </div>
          </motion.article>

          {/* Vision */}
          <motion.article
            variants={revealVariants}
            className="group relative isolate flex flex-col overflow-hidden rounded-xl bg-primary p-5 text-white sm:p-6 lg:p-7"
          >
            {/* Decorative number */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-2 -z-10 font-heading text-[85px] font-extrabold leading-none tracking-tighter text-white/[0.05] lg:text-[110px]"
            >
              02
            </span>

            {/* Subtle background lighting */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-72 w-72 rounded-full bg-secondary/40 blur-3xl"
            />

            {/* Icon and heading */}
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-dark md:h-14 md:w-14">
                <Telescope size={27} strokeWidth={1.5} aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/60">
                  {t("aboutPage.missionVision.vision.label")}
                </span>

                <h3 className="mt-1 font-heading text-2xl font-bold tracking-tight text-white lg:text-3xl">
                  {t("aboutPage.missionVision.vision.title")}
                </h3>
              </div>
            </div>

            {/* Description */}
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 md:text-base">
              {t("aboutPage.missionVision.vision.description")}
            </p>

            {/* Compact animated graphic */}
            <div className="mt-auto pt-4 [&>svg]:h-16 [&>svg]:w-full">
              <VisionGraphic reducedMotion={reducedMotion} />
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}

export default MissionVisionSection;
