import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useMotionValue,
  animate,
} from "motion/react";

import {
  Ship,
  Truck,
  Plane,
  ArrowUpRight,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";

import RoadFreight from "../assets/images/hero/road_freight_hero.webp";
import SeaFreight from "../assets/images/hero/sea_freight_hero.webp";
import AirFreight from "../assets/images/hero/air_freight.webp";

const SLIDE_DURATION = 7000;

const slides = [
  {
    id: "sea",
    number: "01",
    image: SeaFreight,
    icon: Ship,
    label: "services.sea",
    path: "/services/sea-freight",
    position: "object-[65%_center] md:object-center",
  },
  {
    id: "road",
    number: "02",
    image: RoadFreight,
    icon: Truck,
    label: "services.road",
    path: "/services/road-freight",
    position: "object-[65%_center] md:object-center",
  },
  {
    id: "air",
    number: "03",
    image: AirFreight,
    icon: Plane,
    label: "services.air",
    path: "/services/air-freight",
    position: "object-[65%_center] md:object-center",
  },
];

const textVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -15,
    transition: {
      duration: 0.2,
    },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.25,
    },
  },
};

function HeroSection() {
  const { t, i18n } = useTranslation();
  const reducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(null);

  const progress = useMotionValue(0);

  const isPlaying = autoPlay ?? !reducedMotion;

  const activeSlide = slides[activeIndex];

  const translationKey = `hero.slides.${activeSlide.id}`;

  // Automatic slide rotation and progress animation
  useEffect(() => {
    if (!isPlaying) return;

    const remainingDuration = (SLIDE_DURATION / 1000) * (1 - progress.get());

    const controls = animate(progress, 1, {
      duration: remainingDuration,
      ease: "linear",
      onComplete: () => {
        progress.set(0);

        setActiveIndex((previous) => (previous + 1) % slides.length);
      },
    });

    return () => controls.stop();
  }, [activeIndex, isPlaying, progress]);

  function selectSlide(index) {
    setAutoPlay(false);
    progress.set(0);
    setActiveIndex(index);
  }

  function toggleAutoPlay() {
    setAutoPlay(!isPlaying);
  }

  return (
    <section className="relative isolate flex min-h-[680px] flex-col overflow-hidden bg-dark text-white lg:min-h-[max(640px,80svh)]">
      {/* Background images */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {slides.map((slide, index) => (
          <motion.img
            key={slide.id}
            src={slide.image}
            alt=""
            loading="eager"
            fetchPriority={index === 0 ? "high" : "low"}
            initial={false}
            animate={{
              opacity: activeIndex === index ? 1 : 0,
              scale: activeIndex === index && !reducedMotion ? 1.05 : 1,
            }}
            transition={{
              opacity: {
                duration: reducedMotion ? 0 : 0.9,
                ease: "easeInOut",
              },
              scale: {
                duration: reducedMotion ? 0 : 8,
                ease: "easeOut",
              },
            }}
            className={`absolute inset-0 h-full w-full object-cover ${slide.position}`}
          />
        ))}
      </div>

      {/* Horizontal gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-dark/95 via-dark/55 to-dark/5"
      />

      {/* Bottom gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-dark via-transparent to-dark/15"
      />

      {/* Mobile overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-dark/25 lg:hidden"
      />

      <div className="site-container flex flex-1 flex-col">
        {/* Main hero content */}
        <div className="flex flex-1 items-center py-16 md:py-20 lg:py-24">
          <div className="w-full max-w-5xl">
            {/* Static introductory label */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 shrink-0 bg-accent" />

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent sm:text-sm">
                {t("hero.eyebrow")}
              </span>
            </div>

            {/* Animated slide content */}
            <div
              aria-live={isPlaying ? "off" : "polite"}
              aria-atomic="true"
              className="min-h-[250px] sm:min-h-[270px] lg:min-h-[300px]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeSlide.id}-${i18n.resolvedLanguage}`}
                  variants={reducedMotion ? undefined : containerVariants}
                  initial={reducedMotion ? false : "hidden"}
                  animate="visible"
                  exit={reducedMotion ? undefined : "exit"}
                >
                  {/* Main headline */}
                  <h1 className="max-w-5xl font-heading leading-[1.08] tracking-[-0.045em]">
                    <span className="block overflow-hidden pb-1">
                      <motion.span
                        variants={reducedMotion ? undefined : textVariants}
                        className="block text-[clamp(2rem,4.5vw,4.25rem)] font-semibold text-white"
                      >
                        {t(`${translationKey}.titleFirst`)}
                      </motion.span>
                    </span>

                    <span className="block overflow-hidden pb-2">
                      <motion.span
                        variants={reducedMotion ? undefined : textVariants}
                        className="block text-[clamp(2.5rem,5.5vw,5.25rem)] font-extrabold text-accent"
                      >
                        {t(`${translationKey}.titleHighlight`)}
                      </motion.span>
                    </span>
                  </h1>

                  {/* Slide description */}
                  <motion.p
                    variants={reducedMotion ? undefined : textVariants}
                    className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base lg:text-lg"
                  >
                    {t(`${translationKey}.description`)}
                  </motion.p>

                  {/* Action buttons */}
                  <motion.div
                    variants={reducedMotion ? undefined : textVariants}
                    className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
                  >
                    <Link
                      to="/contact"
                      className="btn-accent group gap-4 px-6 py-4"
                    >
                      {t("common.getQuote")}

                      <ArrowUpRight
                        size={18}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                      />
                    </Link>

                    <Link
                      to="/services"
                      className="group inline-flex items-center justify-center gap-3 rounded-md border border-white/30 bg-white/5 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:border-white/60 hover:bg-white/10"
                    >
                      {t("common.exploreServices")}

                      <ArrowRight
                        size={17}
                        className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
                      />
                    </Link>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom transportation navigation */}
        <div className="pb-6 lg:pb-10">
          <div className="flex items-end gap-3 lg:gap-6">
            {/* Transportation selectors */}
            <div
              role="group"
              aria-label={t("hero.controls.selectService")}
              className="grid min-w-0 flex-1 grid-cols-3 gap-2 sm:gap-4 lg:gap-6"
            >
              {slides.map((slide, index) => {
                const Icon = slide.icon;
                const isActive = index === activeIndex;

                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectSlide(index)}
                    className={`group relative overflow-hidden rounded-md border text-left transition-colors duration-300 ${
                      isActive
                        ? "border-white/20 bg-white/10"
                        : "border-white/10 bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    {/* Progress track */}
                    <div className="absolute inset-x-0 top-0 h-[2px] bg-white/15">
                      {isActive && (
                        <motion.div
                          className="h-full w-full origin-left bg-accent"
                          style={{ scaleX: progress }}
                        />
                      )}
                    </div>

                    <div className="flex min-h-24 flex-col justify-between gap-3 p-3 sm:p-4 lg:min-h-28 lg:p-5">
                      {/* Icon and slide number */}
                      <div className="flex items-center justify-between gap-2">
                        <Icon
                          size={24}
                          strokeWidth={1.6}
                          aria-hidden="true"
                          className={`transition-colors duration-300 ${
                            isActive
                              ? "text-accent"
                              : "text-white/50 group-hover:text-white"
                          }`}
                        />

                        <span
                          className={`text-[10px] font-medium sm:text-xs ${
                            isActive ? "text-accent" : "text-white/40"
                          }`}
                        >
                          {slide.number}
                        </span>
                      </div>

                      {/* Transportation label */}
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-semibold leading-snug transition-colors duration-300 sm:text-sm lg:text-base ${
                            isActive
                              ? "text-white"
                              : "text-white/65 group-hover:text-white"
                          }`}
                        >
                          {t(slide.label)}
                        </span>

                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className={`hidden shrink-0 transition-colors lg:block ${
                            isActive ? "text-accent" : "text-white/30"
                          }`}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Play / pause */}
            <button
              type="button"
              onClick={toggleAutoPlay}
              aria-label={
                isPlaying ? t("hero.controls.pause") : t("hero.controls.play")
              }
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-accent hover:text-accent sm:flex"
            >
              {isPlaying ? <Pause size={17} /> : <Play size={17} />}
            </button>
          </div>

          {/* Mobile playback control */}
          <div className="mt-4 flex justify-end sm:hidden">
            <button
              type="button"
              onClick={toggleAutoPlay}
              aria-label={
                isPlaying ? t("hero.controls.pause") : t("hero.controls.play")
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:text-accent"
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
