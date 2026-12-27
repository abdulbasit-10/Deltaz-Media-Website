import SubpageHero from "../components/services/SubpageHero";
import seoHeroSearch from "../assets/seo-hero-search.png";
import seoHeroChart from "../assets/insights-chart.svg";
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
      <SubpageHero
        breadcrumb="Our Services / SEO"
        eyebrow="SEO Services in DUBAI"
        heading="Improve Your Visibility Where"
        highlightedText="Customers Are Searching."
        paragraphs={[
          "A well-planned SEO strategy helps your website become more accessible, relevant, and visible for searches connected to your business.",
          "At Deltaz Media, we provide SEO services in Dubai and across the UAE, covering technical SEO, content optimisation, local SEO, keyword research, and ongoing search performance analysis.",
          "Our approach focuses on relevant search opportunities, website quality, and practical improvements that support your business objectives.",
        ]}
        ctaText="Discuss Your SEO Requirements"
        image={seoHeroSearch}
        secondaryImage={seoHeroChart}
        visualVariant="search"
        imageAlt="SEO search results visibility"
        visualLabel="Rank"
        visualLabelSecondary="Higher"
        headingId="seo-hero-heading"
      />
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
