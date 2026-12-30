import SubpageHero from "./SubpageHero";
import leadHeroImage from "../../assets/Hero 1.png";
import ServiceApproach from "./ServiceApproach";
import contentApproachImage from "../../assets/image4.png";
import ServiceCards from "./ServiceCards";
import FAQSection from "./FAQSection";
import FocusAreas from "../common/FocusAreas";
import ProcessFlow from "../common/ProcessFlow";
import { leadGenerationServiceCards } from "../../data/serviceCardSections";
import LocationChips from "../common/LocationChips";
import dubaiImage from "../../assets/div.png";
import CTACard from "../common/CTACard";
const leadGenerationProcessSteps = [
  {
    number: "01",
    title: "Business & Sales Discovery",
    description:
      "We understand your offer, ideal customers, sales process, and lead qualification needs.",
  },
  {
    number: "02",
    title: "Audience & Channel Research",
    description:
      "We identify relevant audiences and the acquisition channels suited to your goals.",
  },
  {
    number: "03",
    title: "Campaign & Journey Planning",
    description:
      "We align campaign messaging, landing pages, and enquiry journeys with your offer.",
  },
  {
    number: "04",
    title: "Launch & Follow-Up",
    description:
      "We launch agreed activity and consider how enquiries are captured and followed up.",
  },
  {
    number: "05",
    title: "Measure & Improve",
    description:
      "We review lead quality and campaign indicators to guide ongoing improvements.",
  },
];

const leadGenerationFocusAreas = [
  {
    number: "01",
    title: "Ideal customer fit",
    description:
      "Defining the audiences and decision-makers most relevant to your business.",
  },
  {
    number: "02",
    title: "Relevant acquisition",
    description:
      "Choosing channels that can reach prospects with genuine interest.",
  },
  {
    number: "03",
    title: "Clear messaging",
    description:
      "Communicating your offer and value in a way that supports informed action.",
  },
  {
    number: "04",
    title: "Effective enquiry journeys",
    description:
      "Making it straightforward for prospects to express interest and get in touch.",
  },
  {
    number: "05",
    title: "Lead quality",
    description:
      "Considering qualification and follow-up alongside enquiry volume.",
  },
];

const leadGenerationFAQs = [
  {
    question: "What does lead generation include?",
    answer:
      "Lead generation can bring together paid campaigns, SEO, content, landing pages, CRM workflows, and follow-up processes. We select the mix based on your audience, offer, and sales process.",
  },
  {
    question: "How do you improve lead quality?",
    answer:
      "We start by understanding your ideal customers and qualification criteria, then align targeting, messaging, and enquiry journeys with those requirements. Lead quality also depends on timely and consistent follow-up.",
  },
  {
    question: "Can lead generation work for B2B businesses?",
    answer:
      "Yes. We can plan lead generation for B2B businesses by considering decision-makers, longer sales cycles, relevant channels, and the information prospects need before starting a sales conversation.",
  },
  {
    question: "How is lead generation performance tracked?",
    answer:
      "Tracking can include enquiry volume, cost per lead, qualification rates, and progression through your sales process. We use the measures that best reflect your business objectives and available data.",
  },
];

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
          Relevant <span className="text-[#0ea4af]">Opportunities</span>
        </>
      }
      paragraphs={[
        "A large contact list or high enquiry volume does not necessarily translate into qualified sales opportunities.",
        "We begin by understanding your target customers, their needs, buying considerations, and how your business approaches sales.",
        "This helps us develop relevant messaging, select appropriate acquisition channels, and establish practical lead qualification criteria.",
      ]}
      highlight="Our focus is on generating enquiries and conversations with prospects who are more closely aligned with your products or services."
      image={contentApproachImage}
      imageAlt="Content strategists reviewing marketing performance charts"
      imageClassName="left-[-29.93%] top-0 h-full w-[149.08%] max-w-none object-cover"
    />
    <ServiceCards {...leadGenerationServiceCards} />
    <FocusAreas
      id="lead-generation-focus"
      eyebrow="Why Work With Deltaz Media?"
      heading="Lead Generation Focused on Fit."
      paragraphs={[
        "We consider the complete journey from reaching a potential customer to creating a meaningful sales conversation.",
        "Our approach connects targeting, messaging, enquiry paths, and qualification with the way your business handles new opportunities.",
      ]}
      listHeading="Our lead generation work focuses on:"
      items={leadGenerationFocusAreas}
    />
    <ProcessFlow
      id="lead-generation-process"
      heading="Our Lead Generation Process"
      subtitle="From Audience Research to Qualified Opportunities."
      steps={leadGenerationProcessSteps}
    />


      <ServiceApproach
  id="dubai-lead-generation"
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
    <FAQSection items={leadGenerationFAQs} />

      <CTACard
        id="lead-generation-cta"
        heading="Build a More Focused Lead Generation Strategy."
        // subheading="That's okay."
        paragraphs={["Deltaz Media helps businesses identify relevant prospects, develop acquisition campaigns, and improve lead capture processes that support their sales objectives."]}
        buttons={[
          { label: "Discuss Your Lead Generation Requirements", href: "/contact" },
          // { label: "See What We've Achieved", href: "/#success-stories" },
        ]}
          headingSize="text-[22px] sm:text-[44px]"
          paragraphSize="text-sm sm:text-base"
      />
    </>
  );
};

export default LeadGeneration;
