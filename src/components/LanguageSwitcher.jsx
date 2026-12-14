import { useTranslation } from "react-i18next";

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage || "en";

  const languages = [
    { code: "en", label: "EN", name: "English" },
    { code: "tr", label: "TR", name: "Türkçe" },
  ];

  return (
    <div className="flex items-center gap-2.5">
      {languages.map((language, index) => (
        <div key={language.code} className="flex items-center gap-2.5">
          {index > 0 && <span className="h-3 w-px bg-line" />}

          <button
            type="button"
            aria-label={language.name}
            aria-pressed={currentLanguage === language.code}
            onClick={() => i18n.changeLanguage(language.code)}
            className={`text-xs font-semibold transition-colors duration-200 ${
              currentLanguage === language.code
                ? "text-primary"
                : "text-muted hover:text-primary"
            }`}
          >
            {language.label}
          </button>
        </div>
      ))}
    </div>
  );
}

export default LanguageSwitcher;
