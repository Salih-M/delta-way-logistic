import { useTranslation } from "react-i18next";

import ServiceDetailHero from "../components/ServiceDetailHero";
import ServiceIntroduction from "../sections/service-detail/ServiceIntroduction";
import ServiceSolutions from "../sections/service-detail/ServiceSolutions";
import ServiceAdvantages from "../sections/service-detail/ServiceAdvantages";
import RelatedServices from "../sections/service-detail/RelatedServices";

function ServiceDetailLayout({
  service,
  heroImage,
  detailImage,
  heroImagePosition = "center center",
  detailImagePosition = "center 55%",
}) {
  const { t } = useTranslation();

  const translationKey = `serviceDetails.${service}`;

  return (
    <>
      <ServiceDetailHero
        image={heroImage}
        titleFirst={t(`${translationKey}.hero.titleFirst`)}
        titleHighlight={t(`${translationKey}.hero.titleHighlight`)}
        breadcrumb={t(`${translationKey}.hero.breadcrumb`)}
        imagePosition={heroImagePosition}
      />

      <ServiceIntroduction
        service={service}
        image={detailImage}
        imagePosition={detailImagePosition}
      />

      <ServiceSolutions service={service} />

      <ServiceAdvantages service={service} />

      <RelatedServices service={service} />
    </>
  );
}

export default ServiceDetailLayout;
