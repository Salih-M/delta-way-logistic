import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";
import { House, ChevronRight } from "lucide-react";

function PageHero({
  image,
  titleFirst,
  titleHighlight,
  description,
  breadcrumbs = [],
  imagePosition = "center",
}) {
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
      y: reducedMotion ? 0 : 25,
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
    <section className="relative isolate flex min-h-[340px] items-center overflow-hidden bg-dark text-white md:min-h-[380px] lg:min-h-[400px]">
      {/* Background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.img
          src={image}
          alt=""
          loading="eager"
          fetchPriority="high"
          initial={reducedMotion ? false : { scale: 1.06, opacity: 0.7 }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: reducedMotion ? 0 : 1.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            objectPosition: imagePosition,
          }}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Horizontal gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-dark/95 via-dark/55 to-dark/10"
      />

      {/* Vertical gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-dark/65 via-transparent to-dark/20"
      />

      {/* Mobile overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-dark/25 lg:hidden"
      />

      <div className="site-container relative py-12 md:py-16">
        <motion.div
          variants={containerVariants}
          initial={reducedMotion ? false : "hidden"}
          animate="visible"
          className="max-w-4xl"
        >
          {/* Breadcrumb navigation */}
          <motion.nav
            variants={revealVariants}
            aria-label={t("common.breadcrumb")}
            className="mb-7 md:mb-9"
          >
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium sm:gap-3 sm:text-sm">
              {/* Home */}
              <li>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-white/65 transition-colors hover:text-white"
                >
                  <House size={15} strokeWidth={1.7} aria-hidden="true" />

                  {t("nav.home")}
                </Link>
              </li>

              {/* Additional breadcrumbs */}
              {breadcrumbs.map((item, index) => {
                const isLast = index === breadcrumbs.length - 1;

                return (
                  <li
                    key={`${item.label}-${index}`}
                    className="flex items-center gap-2 sm:gap-3"
                  >
                    <ChevronRight
                      size={13}
                      aria-hidden="true"
                      className="text-white/35"
                    />

                    {isLast ? (
                      <span aria-current="page" className="text-accent">
                        {item.label}
                      </span>
                    ) : (
                      <Link
                        to={item.path}
                        className="text-white/65 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </motion.nav>

          {/* Main heading */}
          <h1 className="font-heading leading-[1.08] tracking-[-0.045em]">
            {/* White heading */}
            <span className="block overflow-hidden pb-1">
              <motion.span
                variants={revealVariants}
                className="block text-[clamp(2.25rem,4.5vw,4rem)] font-semibold text-white"
              >
                {titleFirst}
              </motion.span>
            </span>

            {/* Orange heading */}
            {titleHighlight && (
              <span className="block overflow-hidden pb-2">
                <motion.span
                  variants={revealVariants}
                  className="block text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold text-accent"
                >
                  {titleHighlight}
                </motion.span>
              </span>
            )}
          </h1>

          {/* Description */}
          {description && (
            <motion.p
              variants={revealVariants}
              className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 md:text-base lg:text-lg"
            >
              {description}
            </motion.p>
          )}
        </motion.div>
      </div>

      {/* Bottom accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-accent/70 via-accent/20 to-transparent"
      />
    </section>
  );
}

export default PageHero;
