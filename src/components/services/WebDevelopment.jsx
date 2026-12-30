import SubpageHero from "./SubpageHero";
import performanceHeroImage from "../../assets/Hero 1.png";
import ServiceApproach from "./ServiceApproach";
import contentApproachImage from "../../assets/image4.png";
import ServiceCards from "./ServiceCards";
import { webDevelopmentServiceCards } from "../../data/serviceCardSections";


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

      <ServiceApproach
      id="content-approach"
      heading={
        <>
          Web & App Development With 
          <br className="hidden sm:block" />
         a 
          <span className="text-[#0ea4af]">  Practical Approach  </span>  
        </>
      }
      paragraphs={[
        "Every development project has different requirements.",
        "A corporate website may need clear navigation, service information, and enquiry forms. An e-commerce store requires product management, payment integration, and a straightforward checkout process. A business application may need user accounts, dashboards, and integrations with existing systems.",
        "We assess the purpose of the project, the intended users, the required functionality, and the available resources before recommending an approach."
      ]}
      highlight="Our focus is on developing solutions that are functional, maintainable, and appropriate for the business."
      image={contentApproachImage}
      imageAlt="Content strategists reviewing marketing performance charts"
      imageClassName="left-[-29.93%] top-0 h-full w-[149.08%] max-w-none object-cover"
    />
    <ServiceCards {...webDevelopmentServiceCards} />
   </>
  )
}

export default WebDevelopment
