import ContactInformation from "./ContactInformation";
import EnquiryForm from "./EnquiryForm";

function ContactSection() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-white py-12 md:py-16 lg:py-20"
    >
      <div className="site-container">
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 xl:gap-24">
          {/* Left — Company information */}
          <ContactInformation />

          {/* Right — Enquiry form */}
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
