import SubpageHero from "./SubpageHero";
import leadHeroImage from "../../assets/Hero 1.png";

const LeadGeneration = () => {
  return (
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
  );
};

export default LeadGeneration;
