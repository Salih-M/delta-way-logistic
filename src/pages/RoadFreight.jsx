import ServiceDetailLayout from "../layouts/ServiceDetailLayout";

import RoadFreightHeroImage from "../assets/images/services/road_freight_detail_hero.webp";
import RoadFreightDetailImage from "../assets/images/services/road_freight_detail.webp";

function RoadFreight() {
  return (
    <ServiceDetailLayout
      service="road"
      heroImage={RoadFreightHeroImage}
      detailImage={RoadFreightDetailImage}
    />
  );
}

export default RoadFreight;
