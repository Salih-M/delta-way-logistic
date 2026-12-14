import { useTranslation } from "react-i18next";

import PageHero from "../components/PageHero";
import CompanySection from "../sections/about/CompanySection";
import MissionVisionSection from "../sections/about/MissionVisionSection";
import CommitmentSection from "../sections/about/CommitmentSection";

import AboutHeroImage from "../assets/images/about/about_hero.webp";

function About() {
  const { t } = useTranslation();

  return (
    <>
      <PageHero
        image={AboutHeroImage}
        titleFirst={t("aboutPage.hero.titleFirst")}
        titleHighlight={t("aboutPage.hero.titleHighlight")}
        description={t("aboutPage.hero.description")}
        breadcrumbs={[
          {
            label: t("nav.about"),
            path: "/about",
          },
        ]}
        imagePosition="center 55%"
      />

      <MissionVisionSection />
      <CompanySection />
      <CommitmentSection />
    </>
  );
}

export default About;
