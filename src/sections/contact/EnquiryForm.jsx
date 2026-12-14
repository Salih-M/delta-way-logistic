import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";

import {
  Ship,
  Truck,
  Plane,
  ArrowUpRight,
  Info,
  CircleHelp,
  MessageSquare,
} from "lucide-react";

const initialFormData = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  origin: "",
  destination: "",
  message: "",
};

const transportationOptions = [
  {
    id: "sea",
    icon: Ship,
  },
  {
    id: "road",
    icon: Truck,
  },
  {
    id: "air",
    icon: Plane,
  },
  {
    id: "unsure",
    icon: CircleHelp,
  },
  {
    id: "other",
    icon: MessageSquare,
  },
];

const inputClassName = `
  w-full min-w-0 rounded-md border border-line
  bg-white px-4 py-3 text-sm text-ink
  outline-none transition-colors duration-200
  placeholder:text-muted/60
  hover:border-primary/30
  focus:border-primary focus:ring-2
  focus:ring-primary/10
`;

function FormField({
  id,
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  required = false,
  autoComplete,
  maxLength,
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-primary"
      >
        {label}

        {required && <span className="ml-1 text-accent">*</span>}
      </label>

      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        maxLength={maxLength}
        className={inputClassName}
      />
    </div>
  );
}

function EnquiryForm() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  const translationKey = "contactPage.form";

  const [formData, setFormData] = useState({
    ...initialFormData,
  });

  const [submissionNotice, setSubmissionNotice] = useState(false);

  function updateField(name, value) {
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setSubmissionNotice(false);
  }

  function handleChange(event) {
    const { name, value } = event.target;

    updateField(name, value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    // Development preview only.
    // No form data is transmitted or stored.
    // Submission integration will be added separately.

    setSubmissionNotice(true);
  }

  return (
    <motion.div
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              y: 25,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="min-w-0 rounded-2xl border border-line bg-canvas p-5 sm:p-7 lg:p-8"
    >
      {/* Form heading */}
      <div className="mb-7">
        <h2 className="font-heading text-2xl font-bold tracking-[-0.035em] text-primary sm:text-3xl">
          {t(`${translationKey}.title`)}
        </h2>

        <p className="mt-2 text-sm leading-6 text-muted">
          {t(`${translationKey}.description`)}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Personal and company information */}
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            id="fullName"
            label={t(`${translationKey}.fields.fullName`)}
            placeholder={t(`${translationKey}.placeholders.fullName`)}
            value={formData.fullName}
            onChange={handleChange}
            autoComplete="name"
            maxLength={100}
            required
          />

          <FormField
            id="company"
            label={t(`${translationKey}.fields.company`)}
            placeholder={t(`${translationKey}.placeholders.company`)}
            value={formData.company}
            onChange={handleChange}
            autoComplete="organization"
            maxLength={150}
          />

          <FormField
            id="email"
            type="email"
            label={t(`${translationKey}.fields.email`)}
            placeholder={t(`${translationKey}.placeholders.email`)}
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            maxLength={254}
            required
          />

          <FormField
            id="phone"
            type="tel"
            label={t(`${translationKey}.fields.phone`)}
            placeholder={t(`${translationKey}.placeholders.phone`)}
            value={formData.phone}
            onChange={handleChange}
            autoComplete="tel"
            maxLength={40}
          />
        </div>

        {/* Transportation service */}
        <fieldset className="min-w-0">
          <legend className="mb-3 text-sm font-semibold text-primary">
            {t(`${translationKey}.fields.service`)}

            <span className="ml-1 text-accent">*</span>
          </legend>

          <div className="grid grid-cols-6 gap-2">
            {transportationOptions.map((option, index) => {
              const Icon = option.icon;

              const isSelected = formData.service === option.id;

              return (
                <label
                  key={option.id}
                  className={`
                    relative cursor-pointer
                    ${index < 3 ? "col-span-2" : "col-span-3"}
                  `}
                >
                  <input
                    type="radio"
                    name="service"
                    value={option.id}
                    checked={isSelected}
                    onChange={handleChange}
                    required
                    className="peer sr-only"
                  />

                  <span
                    className={`
                      flex h-full min-h-14 items-center
                      justify-center gap-2 rounded-lg border
                      px-2 py-3 text-center transition-all
                      duration-200
                      peer-focus-visible:outline-2
                      peer-focus-visible:outline-offset-2
                      peer-focus-visible:outline-primary
                      ${index < 3 ? "min-h-20 flex-col" : "flex-row"}
                      ${
                        isSelected
                          ? "border-primary bg-primary text-white"
                          : "border-line bg-white text-primary hover:border-primary/40"
                      }
                    `}
                  >
                    <Icon
                      size={index < 3 ? 25 : 17}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className={isSelected ? "text-accent" : "text-primary"}
                    />

                    <span className="text-xs font-semibold">
                      {t(`${translationKey}.services.${option.id}`)}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Origin and destination */}
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            id="origin"
            label={t(`${translationKey}.fields.origin`)}
            placeholder={t(`${translationKey}.placeholders.origin`)}
            value={formData.origin}
            onChange={handleChange}
            maxLength={150}
          />

          <FormField
            id="destination"
            label={t(`${translationKey}.fields.destination`)}
            placeholder={t(`${translationKey}.placeholders.destination`)}
            value={formData.destination}
            onChange={handleChange}
            maxLength={150}
          />
        </div>

        {/* Shipment details */}
        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-semibold text-primary"
          >
            {t(`${translationKey}.fields.message`)}

            <span className="ml-1 text-accent">*</span>
          </label>

          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder={t(`${translationKey}.placeholders.message`)}
            required
            rows={5}
            maxLength={3000}
            className={`${inputClassName} min-h-32 resize-y`}
          />

          <div className="mt-1 flex justify-end">
            <span className="text-[11px] tabular-nums text-muted">
              {formData.message.length}/3000
            </span>
          </div>
        </div>

        {/* Required fields and development notice */}
        <div className="space-y-2 border-t border-line pt-4">
          <p className="text-xs text-muted">
            <span className="text-accent">*</span>{" "}
            {t(`${translationKey}.requiredFields`)}
          </p>

          <p className="flex items-start gap-2 text-xs leading-5 text-muted">
            <Info size={15} aria-hidden="true" className="mt-0.5 shrink-0" />

            {t(`${translationKey}.previewNotice`)}
          </p>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-md bg-accent px-5 py-4 text-sm font-bold text-dark transition-colors duration-300 hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {t(`${translationKey}.submit`)}

          <ArrowUpRight
            size={20}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
          />
        </button>

        {/* Submission status */}
        {submissionNotice && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-lg border border-primary/10 bg-primary/5 p-4"
          >
            <Info
              size={19}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />

            <p className="text-sm leading-6 text-primary">
              {t(`${translationKey}.submissionNotice`)}
            </p>
          </div>
        )}
      </form>
    </motion.div>
  );
}

export default EnquiryForm;
