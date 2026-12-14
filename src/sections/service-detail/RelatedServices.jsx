import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";

import { Ship, Truck, Plane, ArrowUpRight } from "lucide-react";

const services = [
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

function RelatedServices({ service }) {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  const relatedServices = services.filter((item) => item.id !== service);

  const translationKey = "serviceDetails.common.related";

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
      aria-labelledby="related-services-heading"
      className="bg-canvas py-10 md:py-12 lg:py-14"
    >
      <div className="site-container">
        {/* Section introduction */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reducedMotion ? 0 : 0.6,
          }}
          className="mb-7"
        >
          {/* Section label */}
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 shrink-0 bg-accent" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted sm:text-xs">
              {t(`${translationKey}.eyebrow`)}
            </span>
          </div>

          {/* Main heading */}
          <h2
            id="related-services-heading"
            className="font-heading text-[clamp(1.625rem,3vw,2.5rem)] font-bold leading-tight tracking-[-0.04em] text-primary"
          >
            {t(`${translationKey}.titleFirst`)}{" "}
            <span className="font-extrabold text-accent">
              {t(`${translationKey}.titleHighlight`)}
            </span>
          </h2>
        </motion.div>

        {/* Related service links */}
        <motion.div
          variants={containerVariants}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-3 md:grid-cols-2 md:gap-5"
        >
          {relatedServices.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                variants={revealVariants}
                className="h-full"
              >
                <Link
                  to={item.path}
                  className="group relative isolate flex h-full items-center gap-4 overflow-hidden rounded-xl border border-line bg-surface p-5 transition-colors duration-500 hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-6 lg:gap-5"
                >
                  {/* Service icon */}
                  <Icon
                    size={34}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="shrink-0 text-accent transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none"
                  />

                  {/* Service information */}
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-lg font-bold leading-tight tracking-tight text-primary transition-colors duration-300 group-hover:text-white md:text-xl">
                      {t(`serviceDetails.${item.id}.hero.breadcrumb`)}
                    </h3>

                    <p className="mt-1 text-xs text-muted transition-colors duration-300 group-hover:text-white/65 sm:text-sm">
                      {t(`${translationKey}.explore`)}
                    </p>
                  </div>

                  {/* Navigation arrow */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-primary transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-dark">
                    <ArrowUpRight
                      size={20}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                    />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default RelatedServices;
