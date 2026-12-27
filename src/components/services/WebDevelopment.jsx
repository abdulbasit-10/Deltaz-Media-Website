import SubpageHero from "./SubpageHero";
import performanceHeroImage from "../../assets/Hero 1.png";

const WebDevelopment = () => {
  return (
   <>
   <SubpageHero
      breadcrumb="Our Services / Performance Marketing"
      eyebrow="Performance Marketing Services in DUBAI"
      heading="Turn Advertising Spend Into"
      highlightedText="Measurable Growth."
      paragraphs={[
        "Performance marketing connects paid media activity to clear commercial goals. The focus is not simply generating clicks or impressions, but bringing the right audiences toward meaningful actions and measurable returns.",
        "At Deltaz Media, we provide performance marketing services in Dubai and across the UAE, covering campaign strategy, paid search, paid social, audience targeting, conversion optimisation, and ongoing reporting.",
        "Our approach is built around relevant audiences, clear measurements, disciplined testing, and continuous improvement across every stage of the campaign.",
      ]}
      ctaText="Discuss Your Performance Campaign"
      image={performanceHeroImage}
      imageAlt="Marketing team planning performance campaign activity"
      visualLabel="Optimize"
      visualLabelSecondary="Every Campaign"
      headingId="performance-marketing-hero-heading"
    />

    
   </>
  )
}

export default WebDevelopment
