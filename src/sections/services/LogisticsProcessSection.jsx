import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";

import { ClipboardList, Route, Network, PackageCheck } from "lucide-react";

const steps = [
  {
    id: "enquiry",
    icon: ClipboardList,
  },
  {
    id: "planning",
    icon: Route,
  },
  {
    id: "coordination",
    icon: Network,
  },
  {
    id: "delivery",
    icon: PackageCheck,
  },
];

function LogisticsProcessSection() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="logistics-process-heading"
      className="bg-surface pb-12 md:pb-14 lg:pb-16"
    >
      <div className="site-container">
        <div className="relative isolate overflow-hidden rounded-xl bg-linear-to-tr from-dark via-primary to-secondary px-6 py-8 text-white sm:px-8 lg:px-12 lg:py-10">


          {/* Section introduction */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reducedMotion ? 0 : 0.6,
            }}
            className="mb-8 lg:mb-10"
          >
            {/* Section label */}
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60 sm:text-xs">
                {t("servicesPage.process.eyebrow")}
              </span>
            </div>

            {/* Main heading */}
            <h2
              id="logistics-process-heading"
              className="font-heading text-[clamp(1.875rem,3.5vw,3rem)] font-bold leading-tight tracking-[-0.04em]"
            >
              {t("servicesPage.process.titleFirst")}{" "}
              <span className="font-extrabold text-accent">
                {t("servicesPage.process.titleHighlight")}
              </span>
            </h2>

            {/* Description */}
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/60 md:text-base">
              {t("servicesPage.process.description")}
            </p>
          </motion.div>

          {/* Process steps */}
          <motion.ol
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative grid gap-6 lg:grid-cols-4 lg:gap-4"
          >
            {/* Desktop background connecting line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[35px] hidden border-t border-dashed border-white/20 lg:block"
            />

            {/* Desktop animated connecting line */}
            <motion.div
              aria-hidden="true"
              variants={{
                hidden: {
                  scaleX: reducedMotion ? 1 : 0,
                },
                visible: {
                  scaleX: 1,
                },
              }}
              transition={{
                duration: reducedMotion ? 0 : 1.8,
                delay: reducedMotion ? 0 : 0.15,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[35px] hidden h-px origin-left bg-accent lg:block"
            />

            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === steps.length - 1;

              return (
                <motion.li
                  key={step.id}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: reducedMotion ? 0 : 15,
                    },
                    visible: {
                      opacity: 1,
                      y: 0,
                    },
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.5,
                    delay: reducedMotion ? 0 : index * 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex items-start gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
                >
                  {/* Mobile connecting line */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="absolute bottom-[-24px] left-[28px] top-14 w-px border-l border-dashed border-accent/30 lg:hidden"
                    />
                  )}

                  {/* Icon and step number */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-dark lg:h-[72px] lg:w-[72px]">
                    {/* Inner circle */}
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/30 bg-primary text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-dark lg:h-14 lg:w-14">
                      <Icon size={25} strokeWidth={1.6} aria-hidden="true" />
                    </div>

                    {/* Step number */}
                    <span
                      aria-hidden="true"
                      className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-dark lg:h-6 lg:w-6 lg:text-[10px]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Step content */}
                  <div className="min-w-0 flex-1 pt-1 lg:mt-5 lg:pt-0">
                    <h3 className="font-heading text-lg font-bold tracking-tight text-white">
                      {t(`servicesPage.process.steps.${step.id}.title`)}
                    </h3>

                    <p className="mt-2 max-w-[260px] text-sm leading-6 text-white/60 lg:mx-auto">
                      {t(`servicesPage.process.steps.${step.id}.description`)}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}

export default LogisticsProcessSection;
