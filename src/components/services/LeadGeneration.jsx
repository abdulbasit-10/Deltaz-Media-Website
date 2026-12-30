import SubpageHero from "./SubpageHero";
import leadHeroImage from "../../assets/Hero 1.png";
import ServiceApproach from "./ServiceApproach";
import contentApproachImage from "../../assets/image4.png";
import ServiceCards from "./ServiceCards";
import { leadGenerationServiceCards } from "../../data/serviceCardSections";

const LeadGeneration = () => {
  return (
    <>
    <SubpageHero
      breadcrumb="Our Services / Lead Generation"
      eyebrow="Lead Generation Services in DUBAI"
      heading="Turn Interest Into"
      highlightedText="Qualified Opportunities."
      paragraphs={[
        "Generating attention is only valuable when it brings the right people closer to a purchase decision. A structured lead generation strategy helps your business attract, qualify, and nurture prospects with genuine commercial intent.",
        "At Deltaz Media, we provide lead generation services in Dubai and across the UAE, connecting paid campaigns, content, SEO, landing pages, CRM workflows, and clear follow-up processes to create measurable opportunities.",
        "Our approach focuses on lead quality, audience relevance, campaign performance, and consistent improvements that support sustainable growth.",
      ]}
      ctaText="Discuss Your Lead Generation"
      image={leadHeroImage}
      imageAlt="Business team discussing lead generation opportunities"
      visualLabel="Generate"
      visualLabelSecondary="Qualified Leads"
      headingId="lead-generation-hero-heading"
    />
  <ServiceApproach
      id="content-approach"
      heading={
        <>
          Lead Generation Focused on 
          <br className="hidden sm:block" />
          Relevant
          <span className="text-[#0ea4af]">  Opportunities </span>
           
        </>
      }
      paragraphs={[
        "A large contact list or high enquiry volume does not necessarily translate into qualified sales opportunities.",
        "We begin by understanding your target customers, their needs, buying considerations, and how your business approaches sales.",
        "This helps us develop relevant messaging, select appropriate acquisition channels, and establish practical lead qualification criteria."
      ]}
      highlight="Our focus is on generating enquiries and conversations with prospects who are more closely aligned with your products or services."
      image={contentApproachImage}
      imageAlt="Content strategists reviewing marketing performance charts"
      imageClassName="left-[-29.93%] top-0 h-full w-[149.08%] max-w-none object-cover"
    />
    <ServiceCards {...leadGenerationServiceCards} />
    </>
  );
};

export default LeadGeneration;
