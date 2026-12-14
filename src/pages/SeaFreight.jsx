import ServiceDetailLayout from "../layouts/ServiceDetailLayout";

import SeaFreightHeroImage from "../assets/images/services/sea_freight_detail_hero.webp";
import SeaFreightDetailImage from "../assets/images/services/sea_freight_detail.webp";

function SeaFreight() {
  return (
    <ServiceDetailLayout
      service="sea"
      heroImage={SeaFreightHeroImage}
      detailImage={SeaFreightDetailImage}
    />
  );
}

export default SeaFreight;
