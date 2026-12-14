import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function NotFound() {
  const { t } = useTranslation();

  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <span className="text-8xl font-bold text-slate-200">404</span>

      <h1 className="mt-4 text-3xl font-bold">{t("notFound.title")}</h1>

      <p className="mt-4 text-slate-600">{t("notFound.description")}</p>

      <Link
        to="/"
        className="mt-8 rounded-md bg-slate-900 px-6 py-3 text-white"
      >
        {t("notFound.backHome")}
      </Link>
    </section>
  );
}

export default NotFound;
