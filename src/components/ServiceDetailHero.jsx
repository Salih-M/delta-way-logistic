import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";

import { House, ChevronRight, ArrowDown } from "lucide-react";

function AnimatedWord({ text, className = "" }) {
  const words = text.split(" ");

  return (
    <span className={className} aria-hidden="true">
      {words.map((word, wordIndex) => (
        <span
          key={`${word}-${wordIndex}`}
          className="inline-block whitespace-nowrap"
        >
          {Array.from(word).map((letter, letterIndex) => (
            <motion.span
              key={`${letter}-${letterIndex}`}
              variants={{
                hidden: {
                  opacity: 0,
                  y: "100%",
                },
                visible: {
                  opacity: 1,
                  y: "0%",
                },
              }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {letter}
            </motion.span>
          ))}

          {wordIndex < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </span>
  );
}

function ServiceDetailHero({
  image,
  titleFirst,
  titleHighlight,
  breadcrumb,
  imagePosition = "center",
  scrollTarget = "service-introduction",
}) {
  const { t, i18n } = useTranslation();
  const reducedMotion = useReducedMotion();

  const language = i18n.resolvedLanguage || "en";
  const isTurkish = language.startsWith("tr");

  const headline = `${titleFirst} ${titleHighlight}`;

  const headingVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: reducedMotion ? 0 : 0.35,
        staggerChildren: reducedMotion ? 0 : 0.055,
      },
    },
  };

  const handleScroll = () => {
    const target = document.getElementById(scrollTarget);

    target?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      aria-labelledby="service-hero-heading"
      lang={language}
      className="relative isolate flex min-h-[400px] items-center justify-center overflow-hidden bg-dark text-white md:min-h-[460px] lg:min-h-[520px]"
    >
      {/* Cinematic background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.img
          src={image}
          alt=""
          loading="eager"
          fetchPriority="high"
          initial={reducedMotion ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{
            duration: reducedMotion ? 0 : 2.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            objectPosition: imagePosition,
          }}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Main dark overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-dark/30"
      />

      {/* Vertical gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-dark/50 via-transparent to-dark/65"
      />

      {/* Breadcrumb navigation */}
      <div className="absolute inset-x-0 top-0">
        <div className="site-container">
          <motion.nav
            initial={reducedMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.6,
            }}
            aria-label={t("common.breadcrumb")}
            className="pt-6 md:pt-8"
          >
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium sm:gap-3 sm:text-sm">
              {/* Home */}
              <li>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-white/75 transition-colors hover:text-white"
                >
                  <House size={15} strokeWidth={1.7} aria-hidden="true" />

                  {t("nav.home")}
                </Link>
              </li>

              {/* Services */}
              <li className="flex items-center gap-2 sm:gap-3">
                <ChevronRight
                  size={13}
                  aria-hidden="true"
                  className="text-white/40"
                />

                <Link
                  to="/services"
                  className="text-white/75 transition-colors hover:text-white"
                >
                  {t("nav.services")}
                </Link>
              </li>

              {/* Current service */}
              <li className="flex items-center gap-2 sm:gap-3">
                <ChevronRight
                  size={13}
                  aria-hidden="true"
                  className="text-white/40"
                />

                <span aria-current="page" className="text-accent">
                  {breadcrumb}
                </span>
              </li>
            </ol>
          </motion.nav>
        </div>
      </div>

      {/* Centered hero typography */}
      <div className="site-container relative py-28 text-center">
        {/* Eyebrow */}
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.6,
            delay: reducedMotion ? 0 : 0.15,
          }}
          className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/80 sm:text-xs md:tracking-[0.35em]"
        >
          {t("serviceDetails.common.eyebrow")}
        </motion.p>

        {/* Animated service title */}
        <motion.h1
          key={`${language}-${headline}`}
          id="service-hero-heading"
          aria-label={headline}
          variants={headingVariants}
          initial={reducedMotion ? false : "hidden"}
          animate="visible"
          className={`flex flex-wrap items-center justify-center gap-x-[0.22em] font-heading font-extrabold uppercase leading-[1.05] tracking-[-0.045em] ${
            isTurkish
              ? "text-[clamp(1.75rem,5.5vw,5.5rem)]"
              : "text-[clamp(2.75rem,8vw,7rem)]"
          }`}
          style={{
            textShadow: "0 4px 35px rgba(0,0,0,0.35)",
          }}
        >
          <span className="inline-block overflow-hidden pb-[0.12em]">
            <AnimatedWord text={titleFirst} className="text-white" />
          </span>

          <span className="inline-block overflow-hidden pb-[0.12em]">
            <AnimatedWord text={titleHighlight} className="text-accent" />
          </span>
        </motion.h1>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.6,
          delay: reducedMotion ? 0 : 1.2,
        }}
        className="absolute inset-x-0 bottom-6 flex justify-center md:bottom-8"
      >
        <button
          type="button"
          onClick={handleScroll}
          aria-label={t("serviceDetails.common.scrollDown")}
          className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/5 text-white backdrop-blur-sm transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-dark"
        >
          <motion.span
            animate={reducedMotion ? { y: 0 } : { y: [0, 4, 0] }}
            transition={{
              duration: 1.8,
              repeat: reducedMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
            className="flex items-center justify-center"
          >
            <ArrowDown size={20} strokeWidth={1.6} aria-hidden="true" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}

export default ServiceDetailHero;
