import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";

import {
  Mail,
  Phone,
  MapPin,
  Globe2,
  Ship,
  Truck,
  Plane,
  ArrowUpRight,
} from "lucide-react";

import { contactDetails } from "../../data/contactDetails";

const transportationModes = [
  { id: "sea", icon: Ship },
  { id: "road", icon: Truck },
  { id: "air", icon: Plane },
];

function ContactInformation() {
  const { t, i18n } = useTranslation();
  const reducedMotion = useReducedMotion();

  const translationKey = "contactPage.information";

  const language = i18n.resolvedLanguage?.startsWith("tr") ? "tr" : "en";

  const address = contactDetails.address[language];

  const contactItems = [
    {
      id: "email",
      icon: Mail,
      value: contactDetails.email,
      href: contactDetails.email ? `mailto:${contactDetails.email}` : null,
    },
    {
      id: "phone",
      icon: Phone,
      value: contactDetails.phone,
      href: contactDetails.phoneHref ? `tel:${contactDetails.phoneHref}` : null,
    },
    {
      id: "address",
      icon: MapPin,
      value: address,
      href: address ? contactDetails.mapUrl : null,
      external: true,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.1,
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
        className="mb-4 flex items-center gap-3"
      >
        <span className="h-px w-8 shrink-0 bg-accent" />

        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted sm:text-xs">
          {t(`${translationKey}.eyebrow`)}
        </span>
      </motion.div>

      {/* Heading */}
      <motion.h2
        id="contact-heading"
        variants={revealVariants}
        className="font-heading text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.045em] text-primary"
      >
        <span className="block">{t(`${translationKey}.titleFirst`)}</span>

        <span className="block text-accent">
          {t(`${translationKey}.titleHighlight`)}
        </span>
      </motion.h2>

      {/* Description */}
      <motion.p
        variants={revealVariants}
        className="mt-5 max-w-md text-sm leading-7 text-muted md:text-base"
      >
        {t(`${translationKey}.description`)}
      </motion.p>

      {/* Contact details */}
      <motion.div
        variants={revealVariants}
        className="mt-8 border-t border-line"
      >
        {contactItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="group flex items-start gap-4 border-b border-line py-5"
            >
              {/* Contact icon */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-canvas text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
              </div>

              {/* Contact information */}
              <div className="min-w-0 flex-1">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  {t(`${translationKey}.items.${item.id}`)}
                </h3>

                {item.value ? (
                  item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="mt-1 inline-flex items-center gap-2 break-all text-sm font-semibold text-primary transition-colors hover:text-secondary sm:text-base"
                    >
                      {item.value}

                      {item.external && (
                        <ArrowUpRight
                          size={14}
                          aria-hidden="true"
                          className="shrink-0 text-accent"
                        />
                      )}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-semibold text-primary sm:text-base">
                      {item.value}
                    </p>
                  )
                ) : (
                  <p className="mt-1 text-sm text-muted">
                    {t(`${translationKey}.pending`)}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* International transportation information */}
      <motion.div
        variants={revealVariants}
        className="relative isolate mt-7 overflow-hidden rounded-xl bg-linear-to-tr from-dark via-primary to-secondary p-5 text-white sm:p-6"
      >
        {/* Decorative globe */}
        <Globe2
          size={180}
          strokeWidth={0.6}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-8 -z-10 text-white/5"
        />

        <Globe2
          size={28}
          strokeWidth={1.5}
          aria-hidden="true"
          className="text-accent"
        />

        <h3 className="mt-3 font-heading text-xl font-bold">
          {t(`${translationKey}.international.title`)}
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-6 text-white/65">
          {t(`${translationKey}.international.description`)}
        </p>

        {/* Transportation modes */}
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/10 pt-4">
          {transportationModes.map((mode) => {
            const Icon = mode.icon;

            return (
              <div key={mode.id} className="flex items-center gap-2">
                <Icon
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="text-accent"
                />

                <span className="text-xs font-medium text-white/80">
                  {t(`networkPage.interactive.filters.${mode.id}`)}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default ContactInformation;
