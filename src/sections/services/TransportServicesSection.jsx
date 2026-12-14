import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";

import { Ship, Truck, Plane, ArrowUpRight } from "lucide-react";

import SeaImage from "../../assets/images/services/sea_freight_overview.webp";
import RoadImage from "../../assets/images/services/road_freight_overview.webp";
import AirImage from "../../assets/images/services/air_freight_overview.webp";

const services = [
  {
    id: "sea",
    icon: Ship,
    image: SeaImage,
    path: "/services/sea-freight",
  },
  {
    id: "road",
    icon: Truck,
    image: RoadImage,
    path: "/services/road-freight",
  },
  {
    id: "air",
    icon: Plane,
    image: AirImage,
    path: "/services/air-freight",
  },
];

function TransportServicesSection() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="transport-services-heading"
      className="relative overflow-hidden bg-surface py-12 md:py-14 lg:py-16"
    >
      <div className="site-container">
        {/* Section introduction */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reducedMotion ? 0 : 0.65,
          }}
          className="mb-10 grid items-end gap-5 lg:mb-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12"
        >
          <div>
            {/* Section label */}
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted sm:text-xs">
                {t("servicesPage.overview.eyebrow")}
              </span>
            </div>

            {/* Heading */}
            <h2
              id="transport-services-heading"
              className="font-heading text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.04em] text-primary"
            >
              <span className="block">
                {t("servicesPage.overview.titleFirst")}
              </span>

              <span className="block font-extrabold text-accent">
                {t("servicesPage.overview.titleHighlight")}
              </span>
            </h2>
          </div>

          {/* Introduction text */}
          <p className="max-w-xl text-sm leading-7 text-muted md:text-base">
            {t("servicesPage.overview.description")}
          </p>
        </motion.div>

        {/* Transportation services */}
        <div className="space-y-6 md:space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const reversed = index % 2 !== 0;

            return (
              <motion.article
                key={service.id}
                initial={reducedMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group grid overflow-hidden rounded-xl border border-line bg-canvas lg:grid-cols-2"
              >
                {/* Service image */}
                <div
                  className={`relative isolate min-h-[220px] overflow-hidden bg-dark sm:min-h-[260px] lg:min-h-[300px] ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={service.image}
                    alt={t(
                      `servicesPage.overview.items.${service.id}.imageAlt`,
                    )}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105 motion-reduce:transform-none"
                  />

                  {/* Image overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-dark/30 via-transparent to-transparent"
                  />

                  {/* Service number */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-5 left-5 font-heading text-4xl font-extrabold tracking-tighter text-white/75"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Service content */}
                <div
                  className={`flex flex-col justify-center p-6 sm:p-8 lg:p-9 ${
                    reversed ? "lg:order-1" : ""
                  }`}
                >
                  {/* Icon and subtitle */}
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-accent">
                      <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                    </div>

                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted sm:text-xs">
                      {t(`servicesPage.overview.items.${service.id}.subtitle`)}
                    </span>
                  </div>

                  {/* Service heading */}
                  <h3 className="font-heading text-[clamp(1.625rem,3vw,2.25rem)] font-bold leading-tight tracking-tight text-primary">
                    {t(`servicesPage.overview.items.${service.id}.title`)}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 max-w-lg text-sm leading-7 text-muted">
                    {t(`servicesPage.overview.items.${service.id}.description`)}
                  </p>

                  {/* Service link */}
                  <div className="mt-6">
                    <Link
                      to={service.path}
                      aria-label={`${t("servicesPage.overview.explore")}: ${t(
                        `servicesPage.overview.items.${service.id}.title`,
                      )}`}
                      className="group/link inline-flex items-center gap-3 text-sm font-semibold text-primary transition-colors duration-300 hover:text-secondary"
                    >
                      <span>{t("servicesPage.overview.explore")}</span>

                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-accent transition-colors duration-300 group-hover/link:border-accent group-hover/link:bg-accent group-hover/link:text-dark">
                        <ArrowUpRight
                          size={18}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transform-none"
                        />
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TransportServicesSection;
