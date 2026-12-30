import SubpageHero from "./SubpageHero";
import performanceHeroImage from "../../assets/Hero 1.png";
import ServiceApproach from "./ServiceApproach";
import contentApproachImage from "../../assets/image4.png";
import ServiceCards from "./ServiceCards";
import { performanceMarketingServiceCards } from "../../data/serviceCardSections";

const PerformanceMarketing = () => {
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
    <ServiceApproach
      id="content-approach"
      heading={
        <>
          Performance Marketing Built  
          <br className="hidden sm:block" />
          Around Your
          <span className="text-[#0ea4af]">  Business Objectives </span>
           
        </>
      }
      paragraphs={[
        "Different businesses require different outcomes from paid advertising. An e-commerce business may focus on purchases and return on ad spend, while a professional services company may priorities qualified enquiries or consultation bookings.",
        "We begin by understanding your business model, target customers, offer, and sales process. This helps determine the most relevant advertising channels, campaign objectives, and performance indicators.",
      ]}
      highlight="Our approach focuses on making informed advertising decisions based on available data rather than increasing spend without a clear strategy."
      image={contentApproachImage}
      imageAlt="Content strategists reviewing marketing performance charts"
      imageClassName="left-[-29.93%] top-0 h-full w-[149.08%] max-w-none object-cover"
    />
    <ServiceCards {...performanceMarketingServiceCards} />
    </>
  );
};

export default PerformanceMarketing;
