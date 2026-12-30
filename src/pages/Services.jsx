import ServicesHero from "../components/services/ServicesHero";
import ServicesAuthority from "../components/services/ServicesAuthority";
import ServicesPerformance from "../components/services/ServicesPerformance";
import ServicesApproach from "../components/services/ServicesApproach";
import ServicesStrategy from "../components/services/ServicesStrategy";
import CTACard from "../components/common/CTACard";
function Services() {
  return (
    <>
      <ServicesHero />
      <ServicesAuthority />
      <ServicesPerformance />
      <ServicesApproach />
      <ServicesStrategy />
        <CTACard
        id="services-cta"
        heading="Not Sure What Your Business Needs?"
        // subheading="That's okay."
        paragraphs={["That's okay. You don't need to arrive with a list of services. You just need to know where you want your business to go. We'll help you identify what's working, what's holding you back, and where the biggest opportunities may be."]}
        buttons={[
          { label: "Book Your Free Audit", href: "/contact" },
          { label: "See What We've Achieved", href: "/#success-stories" },
        ]}
          headingSize="text-[22px] sm:text-[46px]"
          paragraphSize="text-sm sm:text-base"
      />
    </>
  );
}

export default Services;
