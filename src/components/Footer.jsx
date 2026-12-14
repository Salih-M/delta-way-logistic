import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useInView, useReducedMotion } from "motion/react";

import {
  ArrowUpRight,
  ArrowUp,
  Ship,
  Truck,
  Plane,
  Building2,
  Globe,
  Mail,
} from "lucide-react";

import DeltaWayLogoWhite from "../assets/logo/delta_way_logistics_logo_white.png";
import FooterBgImg from "../assets/images/footer/footer_bg.webp";

const serviceLinks = [
  {
    path: "/services/sea-freight",
    label: "services.sea",
    icon: Ship,
  },
  {
    path: "/services/road-freight",
    label: "services.road",
    icon: Truck,
  },
  {
    path: "/services/air-freight",
    label: "services.air",
    icon: Plane,
  },
];

const companyLinks = [
  {
    path: "/about",
    label: "nav.about",
    icon: Building2,
  },
  {
    path: "/network",
    label: "nav.network",
    icon: Globe,
  },
  {
    path: "/contact",
    label: "nav.contact",
    icon: Mail,
  },
];

/* Typewriter animation */
function TypewriterHeading({ firstText, highlightText }) {
  const headingRef = useRef(null);

  const isInView = useInView(headingRef, {
    once: true,
    amount: 0.3,
  });

  const reducedMotion = useReducedMotion();

  const [visibleCount, setVisibleCount] = useState(0);

  const firstCharacters = Array.from(firstText);
  const highlightCharacters = Array.from(highlightText);

  const firstLength = firstCharacters.length;
  const totalLength = firstLength + highlightCharacters.length;

  useEffect(() => {
    if (!isInView || reducedMotion) return;

    let currentIndex = 0;
    let timeoutId;

    const typingSpeed = 55;
    const startDelay = 200;
    const lineDelay = 250;

    function typeNextCharacter() {
      currentIndex += 1;

      setVisibleCount(currentIndex);

      if (currentIndex < totalLength) {
        timeoutId = setTimeout(
          typeNextCharacter,
          currentIndex === firstLength ? lineDelay : typingSpeed,
        );
      }
    }

    timeoutId = setTimeout(typeNextCharacter, startDelay);

    return () => clearTimeout(timeoutId);
  }, [
    isInView,
    reducedMotion,
    firstText,
    highlightText,
    firstLength,
    totalLength,
  ]);

  const count = reducedMotion ? totalLength : visibleCount;

  return (
    <h2
      ref={headingRef}
      className="max-w-5xl font-heading leading-[1.1] tracking-tight"
    >
      {/* Accessible full heading */}
      <span className="sr-only">
        {firstText} {highlightText}
      </span>

      {/* White text */}
      <span
        aria-hidden="true"
        className="relative block text-[clamp(1.875rem,4vw,3.75rem)] font-semibold text-white"
      >
        {/* Reserve the full text space */}
        <span className="invisible">{firstText}</span>

        {/* Animated text */}
        <span className="absolute inset-0">
          {firstCharacters.slice(0, count).join("")}
        </span>
      </span>

      {/* Orange text */}
      <span
        aria-hidden="true"
        className="relative mt-1 block text-[clamp(2.125rem,5vw,4.5rem)] font-extrabold tracking-[-0.045em] text-accent"
      >
        {/* Reserve the full text space */}
        <span className="invisible">{highlightText}</span>

        {/* Animated text */}
        <span className="absolute inset-0">
          {highlightCharacters
            .slice(0, Math.max(0, count - firstLength))
            .join("")}
        </span>
      </span>
    </h2>
  );
}

function Footer() {
  const { t, i18n } = useTranslation();
  const reducedMotion = useReducedMotion();

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <footer className="relative isolate overflow-hidden bg-dark text-white">
      {/* Background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-right bg-no-repeat opacity-50"
        style={{
          backgroundImage: `url(${FooterBgImg})`,
        }}
      />

      {/* Horizontal gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-dark via-dark/80 to-dark/20"
      />

      {/* Vertical gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-dark/90 via-transparent to-dark/30"
      />

      <div className="site-container relative">
        {/* Call to action */}
        <div className="flex flex-col justify-between gap-8 py-8 md:flex-row md:items-end lg:gap-12 lg:py-12">
          <div className="min-w-0 flex-1">
            {/* Animated heading */}
            <TypewriterHeading
              key={i18n.resolvedLanguage}
              firstText={t("footer.cta.titleFirst")}
              highlightText={t("footer.cta.titleHighlight")}
            />

            {/* Description */}
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/70 md:text-base">
              {t("footer.cta.description")}
            </p>
          </div>

          {/* Quote button */}
          <div className="shrink-0 self-start md:self-end">
            <Link to="/contact" className="btn-accent group gap-5 px-7 py-4">
              {t("common.getQuote")}

              <ArrowUpRight
                size={19}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
              />
            </Link>
          </div>
        </div>

        {/* Main footer */}
        <div className="grid gap-10 border-t border-white/15 py-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-12 lg:py-12">
          {/* Company introduction */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center"
              aria-label="Delta Way Logistics — Home"
            >
              <img
                src={DeltaWayLogoWhite}
                alt="Delta Way Logistics"
                className="h-auto w-[200px] object-contain sm:w-[220px] lg:w-[240px]"
                loading="lazy"
                decoding="async"
              />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
              {t("footer.description")}
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.15em]">
              {t("footer.services")}
            </h3>

            <ul className="space-y-4">
              {serviceLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="group flex items-center gap-3 text-sm text-white/70 transition-colors duration-200 hover:text-white"
                    >
                      <Icon
                        size={17}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="shrink-0 text-accent/80 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                      />

                      <span>{t(item.label)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.15em]">
              {t("footer.company")}
            </h3>

            <ul className="space-y-4">
              {companyLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="group flex items-center gap-3 text-sm text-white/70 transition-colors duration-200 hover:text-white"
                    >
                      <Icon
                        size={17}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="shrink-0 text-accent/80 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                      />

                      <span>{t(item.label)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Business enquiries */}
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.15em]">
              {t("footer.enquiries")}
            </h3>

            <p className="text-sm leading-7 text-white/70">
              {t("footer.enquiriesDescription")}
            </p>

            <Link
              to="/contact"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-white"
            >
              {t("common.contactUs")}

              <ArrowUpRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
              />
            </Link>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col gap-5 border-t border-white/15 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-white/60">
            © {new Date().getFullYear()} {t("common.companyName")}.{" "}
            {t("footer.rights")}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-3 self-start text-xs font-medium text-white/70 transition-colors hover:text-white sm:self-auto"
          >
            {t("footer.backToTop")}

            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-dark">
              <ArrowUp size={15} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
