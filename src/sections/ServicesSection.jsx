import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import {
  Ship,
  Truck,
  Plane,
  ArrowUpRight,
  ArrowRight,
  Plus,
  Minus,
} from "lucide-react";

import SeaFreight from "../assets/images/services/sea_freight_service.webp";
import RoadFreight from "../assets/images/services/road_freight_service.webp";
import AirFreight from "../assets/images/services/air_freight_service.webp";

const services = [
  {
    id: "sea",
    number: "01",
    icon: Ship,
    image: SeaFreight,
    label: "services.sea",
    path: "/services/sea-freight",
    position: "object-[40%_center]",
  },
  {
    id: "road",
    number: "02",
    icon: Truck,
    image: RoadFreight,
    label: "services.road",
    path: "/services/road-freight",
    position: "object-center",
  },
  {
    id: "air",
    number: "03",
    icon: Plane,
    image: AirFreight,
    label: "services.air",
    path: "/services/air-freight",
    position: "object-[65%_center]",
  },
];

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

function ServicesSection() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  const [activeService, setActiveService] = useState("sea");

  return (
    <section
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-canvas py-14 md:py-18 lg:py-20"
    >
      <div className="site-container">
        {/* Section introduction */}
        <motion.div
          variants={containerVariants}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-9 grid items-end gap-6 lg:mb-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16"
        >
          <div>
            {/* Section label */}
            <motion.div
              variants={revealVariants}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-0.5 w-8 shrink-0 bg-accent" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted sm:text-xs">
                {t("servicesSection.eyebrow")}
              </span>
            </motion.div>

            {/* Section heading */}
            <h2
              id="services-heading"
              className="font-heading text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.04em] text-primary"
            >
              <motion.span variants={revealVariants} className="block">
                {t("servicesSection.titleFirst")}
              </motion.span>

              <motion.span
                variants={revealVariants}
                className="block font-extrabold text-accent"
              >
                {t("servicesSection.titleHighlight")}
              </motion.span>
            </h2>
          </div>

          {/* Introduction description */}
          <motion.p
            variants={revealVariants}
            className="max-w-lg text-sm leading-7 text-muted md:text-base"
          >
            {t("servicesSection.description")}
          </motion.p>
        </motion.div>

        {/* Service panels */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reducedMotion ? 0 : 0.65,
          }}
          className="flex flex-col gap-3 lg:h-[430px] lg:flex-row lg:gap-4"
        >
          {services.map((service) => {
            const Icon = service.icon;

            const isActive = activeService === service.id;

            return (
              <article
                key={service.id}
                onMouseEnter={() => setActiveService(service.id)}
                onFocusCapture={() => setActiveService(service.id)}
                className={`group relative isolate flex min-w-0 flex-col overflow-hidden rounded-xl bg-dark text-white transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:h-full ${
                  isActive
                    ? "min-h-[350px] lg:flex-[2.5]"
                    : "min-h-[150px] lg:flex-[1]"
                }`}
              >
                {/* Background photograph */}
                <img
                  src={service.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-1000 motion-reduce:transition-none ${
                    service.position
                  } ${isActive ? "scale-105" : "scale-100"}`}
                />

                {/* Main gradient overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-black/95 via-black/35 to-black/10"
                />

                {/* Additional inactive panel overlay */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 -z-10 bg-dark transition-opacity duration-500 motion-reduce:transition-none ${
                    isActive ? "opacity-0" : "opacity-25"
                  }`}
                />

                {/* Panel selection button */}
                <button
                  type="button"
                  onClick={() => setActiveService(service.id)}
                  aria-expanded={isActive}
                  aria-controls={`service-content-${service.id}`}
                  className="absolute inset-0 z-10 rounded-xl outline-offset-[-5px]"
                >
                  <span className="sr-only">{t(service.label)}</span>
                </button>

                {/* Top panel content */}
                <div className="pointer-events-none relative flex items-start justify-between gap-4 p-5 md:p-6">
                  {/* Transportation icon */}
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border backdrop-blur-md transition-colors duration-300 md:h-14 md:w-14 ${
                      isActive
                        ? "border-accent/50 bg-accent text-dark"
                        : "border-white/25 bg-white/10 text-white"
                    }`}
                  >
                    <Icon size={25} strokeWidth={1.7} aria-hidden="true" />
                  </div>

                  {/* Service number */}
                  <span className="font-heading text-sm font-semibold tracking-widest text-white/80">
                    {service.number}
                  </span>
                </div>

                {/* Bottom panel content */}
                <div className="relative mt-auto p-5 md:p-6">
                  {/* Service title */}
                  <div className="pointer-events-none flex items-end justify-between gap-3">
                    <h3
                      className={`font-heading font-bold leading-tight tracking-tight transition-all duration-500 motion-reduce:transition-none ${
                        isActive
                          ? "text-2xl md:text-3xl xl:text-4xl"
                          : "text-xl xl:text-2xl"
                      }`}
                    >
                      {t(service.label)}
                    </h3>

                    {/* Mobile expand indicator */}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 lg:hidden">
                      {isActive ? <Minus size={17} /> : <Plus size={17} />}
                    </span>

                    {/* Desktop expand indicator */}
                    {!isActive && (
                      <ArrowUpRight
                        size={20}
                        className="hidden shrink-0 text-accent lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Active panel details */}
                  <div id={`service-content-${service.id}`}>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={
                            reducedMotion
                              ? false
                              : {
                                  opacity: 0,
                                  height: 0,
                                  y: 10,
                                }
                          }
                          animate={{
                            opacity: 1,
                            height: "auto",
                            y: 0,
                          }}
                          exit={{
                            opacity: 0,
                            height: 0,
                            y: 5,
                          }}
                          transition={{
                            duration: reducedMotion ? 0 : 0.4,
                            delay: reducedMotion ? 0 : 0.1,
                            ease: "easeInOut",
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4">
                            <p className="max-w-md text-sm leading-6 text-white/75">
                              {t(
                                `servicesSection.items.${service.id}.description`,
                              )}
                            </p>

                            <Link
                              to={service.path}
                              className="group/link relative z-20 mt-5 inline-flex items-center gap-3 rounded-md border border-white/25 bg-white/10 px-4 py-3 text-xs font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-dark sm:text-sm"
                            >
                              {t("servicesSection.explore")}

                              <ArrowUpRight
                                size={16}
                                aria-hidden="true"
                                className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transform-none"
                              />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Active panel bottom accent */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left bg-accent transition-transform duration-700 motion-reduce:transition-none ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </article>
            );
          })}
        </motion.div>

        {/* View all services */}
        <div className="mt-8 flex justify-end">
          <Link
            to="/services"
            className="group inline-flex items-center gap-3 text-sm font-semibold text-primary transition-colors hover:text-secondary"
          >
            {t("servicesSection.viewAll")}

            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
