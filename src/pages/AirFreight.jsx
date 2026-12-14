import ServiceDetailLayout from "../layouts/ServiceDetailLayout";

import AirFreightHeroImage from "../assets/images/services/air_freight_detail_hero.webp";
import AirFreightDetailImage from "../assets/images/services/air_freight_detail.webp";

function AirFreight() {
  return (
    <ServiceDetailLayout
      service="air"
      heroImage={AirFreightHeroImage}
      detailImage={AirFreightDetailImage}
    />
  );
}

export default AirFreight;
