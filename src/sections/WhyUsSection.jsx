import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";

import {
  Handshake,
  Route,
  MessagesSquare,
  SlidersHorizontal,
} from "lucide-react";

import WhyUsImage from "../assets/images/why_us/why_us.webp";

const values = [
  {
    id: "customer",
    icon: Handshake,
  },
  {
    id: "coordination",
    icon: Route,
  },
  {
    id: "communication",
    icon: MessagesSquare,
  },
  {
    id: "flexibility",
    icon: SlidersHorizontal,
  },
];

function WhyUsSection() {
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
      aria-labelledby="why-us-heading"
      className="relative isolate overflow-hidden bg-surface py-14 md:py-16 lg:py-20"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-52 -bottom-52 -z-10 h-[600px] w-[600px] rounded-full bg-primary/[0.025]"
      />

      <div className="site-container">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 xl:gap-24">
          {/* Left side — image */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* Main photograph */}
            <div className="group relative isolate h-[340px] overflow-hidden rounded-xl bg-dark sm:h-[420px] lg:h-[540px]">
              <img
                src={WhyUsImage}
                alt={t("whyUs.imageAlt")}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-105 motion-reduce:transform-none"
              />

              {/* Subtle image overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-dark/25 via-transparent to-transparent"
              />
            </div>

            {/* Decorative image corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -left-3 -z-10 hidden h-28 w-28 rounded-bl-xl border-b-2 border-l-2 border-accent lg:block"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-3 -z-10 hidden h-28 w-28 rounded-tr-xl border-r-2 border-t-2 border-line lg:block"
            />
          </motion.div>

          {/* Right side — company approach */}
          <motion.div
            variants={containerVariants}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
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
                {t("whyUs.eyebrow")}
              </span>
            </motion.div>

            {/* Main heading */}
            <h2
              id="why-us-heading"
              className="font-heading text-[clamp(2.25rem,4.5vw,4rem)] font-bold leading-[1.1] tracking-[-0.045em] text-primary"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span variants={revealVariants} className="block">
                  {t("whyUs.titleFirst")}
                </motion.span>
              </span>

              <span className="block overflow-hidden pb-2">
                <motion.span
                  variants={revealVariants}
                  className="block font-extrabold text-accent"
                >
                  {t("whyUs.titleHighlight")}
                </motion.span>
              </span>
            </h2>

            {/* Description */}
            <motion.p
              variants={revealVariants}
              className="mt-4 max-w-xl text-sm leading-7 text-muted md:text-base"
            >
              {t("whyUs.description")}
            </motion.p>

            {/* Company values */}
            <div className="mt-7">
              {values.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.id}
                    variants={revealVariants}
                    className="group flex items-start gap-4 border-t border-line py-4 last:pb-0 md:gap-5 md:py-5"
                  >
                    {/* Icon */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-dark md:h-14 md:w-14">
                      <Icon size={25} strokeWidth={1.6} aria-hidden="true" />
                    </div>

                    {/* Value description */}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-heading text-base font-bold text-primary md:text-lg">
                        {t(`whyUs.items.${item.id}.title`)}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-muted">
                        {t(`whyUs.items.${item.id}.description`)}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default WhyUsSection;
