import ContentHero from "../components/content-marketing/ContentHero";
import ContentApproach from "../components/content-marketing/ContentApproach";
import ServiceCards from "../components/services/ServiceCards";
import ContentResearch from "../components/content-marketing/ContentResearch";
import ContentMethodology from "../components/content-marketing/ContentMethodology";
import ContentPerformance from "../components/content-marketing/ContentPerformance";
import ContentAdvantage from "../components/content-marketing/ContentAdvantage";
import ContentCTA from "../components/content-marketing/ContentCTA";
import { contentMarketingServiceCards } from "../data/serviceCardSections";

function ContentMarketing() {
  return (
    <>
      <ContentHero />
      <ContentApproach />
      <ServiceCards {...contentMarketingServiceCards} />
      <ContentResearch />
      <ContentMethodology />
      <ContentPerformance />
      <ContentAdvantage />
      <ContentCTA />
    </>
  );
}

export default ContentMarketing;
