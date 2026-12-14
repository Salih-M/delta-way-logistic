import { useTranslation } from "react-i18next";

import PageHero from "../components/PageHero";
import TransportServicesSection from "../sections/services/TransportServicesSection";
import LogisticsProcessSection from "../sections/services/LogisticsProcessSection";

import ServicesHeroImage from "../assets/images/services/services_hero.webp";

function Services() {
  const { t } = useTranslation();

  return (
    <>
      <PageHero
        image={ServicesHeroImage}
        titleFirst={t("servicesPage.hero.titleFirst")}
        titleHighlight={t("servicesPage.hero.titleHighlight")}
        description={t("servicesPage.hero.description")}
        breadcrumbs={[
          {
            label: t("nav.services"),
            path: "/services",
          },
        ]}
        imagePosition="center center"
      />

      <TransportServicesSection />
      <LogisticsProcessSection />
    </>
  );
}

export default Services;
