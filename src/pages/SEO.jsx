import SEOHero from "../components/seo/SEOHero";
import ServiceCards from "../components/services/ServiceCards";
import SEODiagnostic from "../components/seo/SEODiagnostic";
import SEOEcosystem from "../components/seo/SEOEcosystem";
import SEOMethodology from "../components/seo/SEOMethodology";
import SEOImpact from "../components/seo/SEOImpact";
import SEOCTA from "../components/seo/SEOCTA";
import { seoServiceCards } from "../data/serviceCardSections";

function SEO() {
  return (
    <>
      <SEOHero />
      <ServiceCards {...seoServiceCards} />
      <SEODiagnostic />
      <SEOEcosystem />
      <SEOMethodology />
      <SEOImpact />
      <SEOCTA />
    </>
  );
}

export default SEO;
