import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./locales/en/translation.json";
import tr from "./locales/tr/translation.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: en,
      },
      tr: {
        translation: tr,
      },
    },

    supportedLngs: ["en", "tr"],

    fallbackLng: "en",

    load: "languageOnly",

    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: "delta-way-language",
    },

    interpolation: {
      escapeValue: false,
    },
  });

function updateDocumentLanguage(language) {
  document.documentElement.lang = language;
}

updateDocumentLanguage(i18n.resolvedLanguage || "en");

i18n.on("languageChanged", updateDocumentLanguage);

export default i18n;
