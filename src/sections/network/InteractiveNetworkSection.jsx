import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import { Globe2, Ship, Truck, Plane, ArrowUpRight } from "lucide-react";

import CartographicWorldMap from "../../components/CartographicWorldMap";

const transportationModes = [
  {
    id: "all",
    icon: Globe2,
    path: "/services",
  },
  {
    id: "sea",
    icon: Ship,
    path: "/services/sea-freight",
  },
  {
    id: "road",
    icon: Truck,
    path: "/services/road-freight",
  },
  {
    id: "air",
    icon: Plane,
    path: "/services/air-freight",
  },
];

function InteractiveNetworkSection() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  const [activeMode, setActiveMode] = useState("all");

  const translationKey = "networkPage.interactive";

  const selectedMode = transportationModes.find(
    (item) => item.id === activeMode,
  );

  const ActiveIcon = selectedMode.icon;

  return (
    <section
      id="interactive-network"
      aria-labelledby="interactive-network-heading"
      className="relative isolate scroll-mt-28 overflow-hidden bg-dark py-10 md:py-12 lg:py-14"
    >
      {/* Background gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-dark via-primary/60 to-dark"
      />

      <div className="site-container">
        {/* Section heading */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reducedMotion ? 0 : 0.65,
          }}
          className="mb-7"
        >
          {/* Eyebrow */}
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 shrink-0 bg-accent" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/65 sm:text-xs">
              {t(`${translationKey}.eyebrow`)}
            </span>
          </div>

          <h2
            id="interactive-network-heading"
            className="font-heading text-[clamp(2rem,4.5vw,4rem)] font-bold leading-tight tracking-[-0.045em] text-white"
          >
            {t(`${translationKey}.titleFirst`)}{" "}
            <span className="font-extrabold text-accent">
              {t(`${translationKey}.titleHighlight`)}
            </span>
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/65 md:text-base">
            {t(`${translationKey}.description`)}
          </p>
        </motion.div>

        {/* Transportation filters */}
        <div
          role="group"
          aria-label={t(`${translationKey}.description`)}
          className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3"
        >
          {transportationModes.map((item) => {
            const Icon = item.icon;
            const isActive = activeMode === item.id;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveMode(item.id)}
                className={`
                  flex cursor-pointer items-center justify-center
                  gap-2.5 rounded-lg border px-4 py-3
                  text-xs font-semibold transition-colors
                  duration-300 focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-accent sm:text-sm
                  ${
                    isActive
                      ? "border-accent bg-accent text-dark"
                      : "border-white/15 bg-white/5 text-white/75 hover:border-white/40 hover:bg-white/10 hover:text-white"
                  }
                `}
              >
                <Icon
                  size={19}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className={isActive ? "text-dark" : "text-accent"}
                />

                {t(`${translationKey}.filters.${item.id}`)}
              </button>
            );
          })}
        </div>

        {/* Interactive map */}
        <div className="relative mx-auto mt-5 w-full max-w-[1150px] md:mt-7">
          <CartographicWorldMap key={activeMode} activeMode={activeMode} />
        </div>

        {/* Map legend */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pb-6">
          {transportationModes
            .filter(
              (item) =>
                item.id !== "all" &&
                (activeMode === "all" || activeMode === item.id),
            )
            .map((item) => (
              <div key={item.id} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    item.id === "sea"
                      ? "bg-[#70acf5]"
                      : item.id === "road"
                        ? "bg-accent"
                        : "bg-white"
                  }`}
                />

                <span className="text-xs text-white/65">
                  {t(`${translationKey}.filters.${item.id}`)}
                </span>
              </div>
            ))}
        </div>

        {/* Selected transportation information */}
        <div className="border-t border-white/15 pt-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeMode}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                y: reducedMotion ? 0 : -8,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.25,
              }}
              className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-start gap-4">
                <ActiveIcon
                  size={34}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-accent"
                />

                <div>
                  <h3 className="font-heading text-xl font-bold tracking-tight text-white md:text-2xl">
                    {t(`${translationKey}.details.${activeMode}.title`)}
                  </h3>

                  <p className="mt-2 max-w-2xl text-sm leading-7 text-white/65">
                    {t(`${translationKey}.details.${activeMode}.description`)}
                  </p>
                </div>
              </div>

              {/* Service link */}
              <Link
                to={selectedMode.path}
                className="group inline-flex shrink-0 items-center gap-3 self-start rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:self-center"
              >
                {t(`${translationKey}.exploreService`)}

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Route information notice */}
        <p className="mt-6 text-[11px] leading-relaxed text-white/55">
          {t(`${translationKey}.disclaimer`)}
        </p>
      </div>
    </section>
  );
}

export default InteractiveNetworkSection;
