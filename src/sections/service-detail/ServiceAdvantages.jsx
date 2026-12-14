import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";

import {
  Globe2,
  Container,
  Wallet,
  Route,
  MapPin,
  SlidersHorizontal,
  Timer,
  CalendarClock,
} from "lucide-react";

// Background images
import SeaAdvantagesImage from "../../assets/images/services/sea_freight_advantages.webp";
import RoadAdvantagesImage from "../../assets/images/services/road_freight_advantages.webp";
import AirAdvantagesImage from "../../assets/images/services/air_freight_advantages.webp";

const serviceBackgrounds = {
  sea: SeaAdvantagesImage,
  road: RoadAdvantagesImage,
  air: AirAdvantagesImage,
};

const serviceAdvantages = {
  sea: [
    {
      id: "connectivity",
      icon: Globe2,
    },
    {
      id: "capacity",
      icon: Container,
    },
    {
      id: "cost",
      icon: Wallet,
    },
  ],

  road: [
    {
      id: "flexibility",
      icon: Route,
    },
    {
      id: "accessibility",
      icon: MapPin,
    },
    {
      id: "capacity",
      icon: SlidersHorizontal,
    },
  ],

  air: [
    {
      id: "speed",
      icon: Timer,
    },
    {
      id: "reach",
      icon: Globe2,
    },
    {
      id: "timing",
      icon: CalendarClock,
    },
  ],
};

// Animated heading text
function AnimatedText({ text, className = "", reducedMotion }) {
  const letterVariants = {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : 0.45,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <span className={className} aria-hidden="true">
      {text.split(" ").map((word, wordIndex) => (
        <span
          key={wordIndex}
          className="mr-[0.24em] inline-block whitespace-nowrap last:mr-0"
        >
          {Array.from(word).map((letter, letterIndex) => (
            <motion.span
              key={letterIndex}
              variants={letterVariants}
              className="inline-block"
            >
              {letter}
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  );
}

function ServiceAdvantages({ service }) {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  const advantages = serviceAdvantages[service] || [];
  const backgroundImage = serviceBackgrounds[service];

  const translationKey = `serviceDetails.${service}.advantages`;

  const titleFirst = t(`${translationKey}.titleFirst`);
  const titleHighlight = t(`${translationKey}.titleHighlight`);

  const headingVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.035,
      },
    },
  };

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

  if (!advantages.length) return null;

  return (
    <section
      aria-labelledby="service-advantages-heading"
      className="relative isolate overflow-hidden bg-dark py-12 md:py-14 lg:py-16"
    >
      {/* Background photograph */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
      >
        <img
          src={backgroundImage}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-40"
        />
      </div>

      {/* Horizontal gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-dark/95 via-dark/60 to-dark/20"
      />

      {/* Vertical gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-dark/85 via-transparent to-dark/15"
      />

      {/* Content */}
      <div className="site-container">
        {/* Section introduction */}
        <div className="mb-9 lg:mb-11">
          {/* Eyebrow */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reducedMotion ? 0 : 0.5,
            }}
            className="mb-4 flex items-center gap-3"
          >
            <span className="h-px w-8 shrink-0 bg-accent" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 sm:text-xs">
              {t("serviceDetails.common.advantages.eyebrow")}
            </span>
          </motion.div>

          {/* Animated heading */}
          <motion.h2
            key={`${service}-${titleFirst}-${titleHighlight}`}
            id="service-advantages-heading"
            aria-label={`${titleFirst} ${titleHighlight}`}
            variants={headingVariants}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="font-heading text-[clamp(2rem,4.5vw,4rem)] font-bold leading-[1.12] tracking-[-0.045em]"
          >
            <AnimatedText
              text={titleFirst}
              className="text-white"
              reducedMotion={reducedMotion}
            />{" "}
            <AnimatedText
              text={titleHighlight}
              className="font-extrabold text-accent"
              reducedMotion={reducedMotion}
            />
          </motion.h2>

          {/* Section description */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reducedMotion ? 0 : 0.65,
            }}
            className="mt-4 max-w-2xl text-sm leading-7 text-white/75 md:text-base"
          >
            {t(`${translationKey}.description`)}
          </motion.p>
        </div>

        {/* Advantages */}
        <motion.div
          variants={containerVariants}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid border-t border-white/15 pt-7 md:grid-cols-3 lg:pt-8"
        >
          {advantages.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.id}
                variants={revealVariants}
                className={`
                  group relative
                  ${
                    index === 0
                      ? "pb-6 md:pb-0 md:pr-6 lg:pr-10"
                      : "border-t border-white/15 py-6 md:border-l md:border-t-0 md:py-0 md:pl-6 lg:pl-10"
                  }
                  ${index === 1 ? "md:pr-6 lg:pr-10" : ""}
                  ${index === advantages.length - 1 ? "pb-0" : ""}
                `}
              >
                {/* Icon */}
                <Icon
                  size={34}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="mb-4 text-accent transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none"
                />

                {/* Title */}
                <h3 className="font-heading text-lg font-bold leading-tight tracking-tight text-white lg:text-xl">
                  {t(`${translationKey}.items.${item.id}.title`)}
                </h3>

                {/* Description */}
                <p className="mt-3 max-w-sm text-sm leading-7 text-white/70">
                  {t(`${translationKey}.items.${item.id}.description`)}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default ServiceAdvantages;
