import ServicesHero from "../components/services/ServicesHero";
import ServicesAuthority from "../components/services/ServicesAuthority";
import ServicesPerformance from "../components/services/ServicesPerformance";
import ServicesApproach from "../components/services/ServicesApproach";
import ServicesStrategy from "../components/services/ServicesStrategy";
import ServicesPhilosophy from "../components/services/ServicesPhilosophy";
import ServicesCTA from "../components/services/ServicesCTA";

function Services() {
  return (
    <>
      <ServicesHero />
      <ServicesAuthority />
      <ServicesPerformance />
      <ServicesApproach />
      <ServicesStrategy />
      {/* <ServicesPhilosophy /> */}
      <ServicesCTA />
    </>
  );
}

export default Services;
