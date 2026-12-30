import SubpageHero from "./SubpageHero";
import performanceHeroImage from "../../assets/Hero 1.png";
import ServiceApproach from "./ServiceApproach";
import contentApproachImage from "../../assets/image4.png";
import ServiceCards from "./ServiceCards";
import FAQSection from "./FAQSection";
import FocusAreas from "../common/FocusAreas";
import ProcessFlow from "../common/ProcessFlow";
import { webDevelopmentServiceCards } from "../../data/serviceCardSections";
import LocationChips from "../common/LocationChips";
import dubaiImage from "../../assets/div.png";
import CTACard from "../common/CTACard";

const webDevelopmentProcessSteps = [
  {
    number: "01",
    title: "Discovery & Requirements",
    description:
      "We understand your project goals, intended users, functionality, and constraints.",
  },
  {
    number: "02",
    title: "Scope & Structure",
    description:
      "We define the project scope and plan the information architecture and key journeys.",
  },
  {
    number: "03",
    title: "Design & Development",
    description:
      "We develop the agreed experience and functionality around your project requirements.",
  },
  {
    number: "04",
    title: "Testing & Refinement",
    description:
      "We review usability and functionality across relevant devices and refine as needed.",
  },
  {
    number: "05",
    title: "Launch & Next Steps",
    description:
      "We prepare the solution for launch and discuss any ongoing support or improvements.",
  },
];

const webDevelopmentFocusAreas = [
  {
    number: "01",
    title: "Project requirements",
    description:
      "Clarifying the goals, functionality, and constraints before development.",
  },
  {
    number: "02",
    title: "User experience",
    description:
      "Organising pages and interactions around the needs of your users.",
  },
  {
    number: "03",
    title: "Responsive design",
    description:
      "Building experiences that are practical across common screen sizes.",
  },
  {
    number: "04",
    title: "Useful functionality",
    description:
      "Implementing features that support your business and its customers.",
  },
  {
    number: "05",
    title: "Maintainable foundations",
    description:
      "Considering reliability and future updates as part of the solution.",
  },
];

const webDevelopmentFAQs = [
  {
    question: "What types of websites and applications do you develop?",
    answer:
      "Projects can include business websites, e-commerce stores, and web applications. We first review the purpose, audience, functionality, and requirements to determine a suitable approach.",
  },
  {
    question: "Can you develop an e-commerce website?",
    answer:
      "Yes. E-commerce projects can include product management, payment integration, and a clear checkout journey, with the exact functionality based on your business requirements.",
  },
  {
    question: "Can you update or improve an existing website?",
    answer:
      "We can review an existing website and discuss improvements to its structure, user experience, or functionality. The recommended work depends on the current site and your objectives.",
  },
  {
    question: "Will my website work on mobile devices?",
    answer:
      "Mobile usability is considered as part of the development approach so that the experience and key functions are practical across common screen sizes and devices.",
  },
];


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
          a <span className="text-[#0ea4af]">Practical Approach</span>
        </>
      }
      paragraphs={[
        "Every development project has different requirements.",
        "A corporate website may need clear navigation, service information, and enquiry forms. An e-commerce store requires product management, payment integration, and a straightforward checkout process. A business application may need user accounts, dashboards, and integrations with existing systems.",
        "We assess the purpose of the project, the intended users, the required functionality, and the available resources before recommending an approach.",
      ]}
      highlight="Our focus is on developing solutions that are functional, maintainable, and appropriate for the business."
      image={contentApproachImage}
      imageAlt="Content strategists reviewing marketing performance charts"
      imageClassName="left-[-29.93%] top-0 h-full w-[149.08%] max-w-none object-cover"
    />
    <ServiceCards {...webDevelopmentServiceCards} />
    <FocusAreas
      id="web-development-focus"
      eyebrow="Why Work With Deltaz Media?"
      heading="Development Built Around Your Needs."
      paragraphs={[
        "We begin by understanding what your website or application needs to do for your business and its users.",
        "That context helps us shape a practical solution with the right structure, functionality, and room for future improvements.",
      ]}
      listHeading="Our development work focuses on:"
      items={webDevelopmentFocusAreas}
    />
    <ProcessFlow
      id="web-development-process"
      heading="Our Web Development Process"
      subtitle="A Clear Path From Requirements to Launch."
      steps={webDevelopmentProcessSteps}
    />
   
   <ServiceApproach
    id="dubai-web-development"
    heading={
      <>
        Personal Branding for CEOs, Founders &amp; Executives{" "}
        <span className="text-[#0ea4af]">in Dubai</span>
      </>
    }
    lead="Dubai's business environment brings together professionals, investors, entrepreneurs, and organizations from diverse industries and international markets."
    paragraphs={[
      "A well-developed professional presence can help executives communicate their expertise and participate more effectively in relevant industry conversations.",
      "Deltaz Media supports CEOs, founders, entrepreneurs, and senior professionals in Dubai and across Pakistan with personal branding strategies tailored to their professional backgrounds and objectives.",
    ]}
    image={dubaiImage}
    imageAlt="Executive presenting a marketing strategy in a Dubai meeting room"
    imageShape="arch"
    imageOverlay={<LocationChips />}
  />
    <FAQSection items={webDevelopmentFAQs} />
          <CTACard
        id="web-development-cta"
        heading="Discuss Your Website or App
            Development Project."
        // subheading="That's okay."
        paragraphs={["Whether you're planning a new website, improving an existing online store, or developing a custom application, Deltaz Media can help assess your requirements and define an appropriate development approach."]}
        buttons={[
          { label: "Discuss Your Development Requirements", href: "/contact" },
          // { label: "See What We've Achieved", href: "/#success-stories" },
        ]}
          headingSize="text-[22px] sm:text-[48px]"
          paragraphSize="text-sm sm:text-base"
      />
   </>
  )
}

export default WebDevelopment
