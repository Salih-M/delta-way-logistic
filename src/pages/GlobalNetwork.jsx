import { useTranslation } from "react-i18next";

import PageHero from "../components/PageHero";
import NetworkIntroduction from "../sections/network/NetworkIntroduction";
import InteractiveNetworkSection from "../sections/network/InteractiveNetworkSection";
import TransportationCorridors from "../sections/network/TransportationCorridors";

import NetworkHeroImage from "../assets/images/network/network_hero.webp";

function GlobalNetwork() {
  const { t } = useTranslation();

  return (
    <>
      <PageHero
        image={NetworkHeroImage}
        titleFirst={t("networkPage.hero.titleFirst")}
        titleHighlight={t("networkPage.hero.titleHighlight")}
        description={t("networkPage.hero.description")}
        breadcrumbs={[
          {
            label: t("nav.network"),
          },
        ]}
        imagePosition="center 55%"
      />

      <NetworkIntroduction />
      <InteractiveNetworkSection />
      <TransportationCorridors />
    </>
  );
}

export default GlobalNetwork;
