import { useTranslation } from "react-i18next";

import PageHero from "../components/PageHero";
import ContactSection from "../sections/contact/ContactSection";

import contactHeroImage from "../assets/images/contact/contact_hero.webp";

function Contact() {
  const { t } = useTranslation();

  return (
    <>
      <PageHero
        image={contactHeroImage}
        titleFirst={t("contactPage.hero.titleFirst")}
        titleHighlight={t("contactPage.hero.titleHighlight")}
        description={t("contactPage.hero.description")}
        breadcrumbs={[
          {
            label: t("nav.contact"),
          },
        ]}
        imagePosition="center 55%"
      />

      <ContactSection />
    </>
  );
}

export default Contact;
