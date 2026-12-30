import SubpageHero from "./SubpageHero";
import performanceHeroImage from "../../assets/Hero 1.png";
import ServiceApproach from "./ServiceApproach";
import contentApproachImage from "../../assets/image4.png";
import ServiceCards from "./ServiceCards";
import FAQSection from "./FAQSection";
import FocusAreas from "../common/FocusAreas";
import ProcessFlow from "../common/ProcessFlow";
import { performanceMarketingServiceCards } from "../../data/serviceCardSections";
import LocationChips from "../common/LocationChips";
import dubaiImage from "../../assets/div.png";
import CTACard from "../common/CTACard";
const performanceMarketingProcessSteps = [
  {
    number: "01",
    title: "Goals & Measurement",
    description:
      "We clarify your business objectives and define relevant campaign indicators.",
  },
  {
    number: "02",
    title: "Audience & Channel Plan",
    description:
      "We assess your audience, offer, and suitable paid media channels.",
  },
  {
    number: "03",
    title: "Campaign Setup",
    description:
      "We plan targeting, messaging, creative requirements, and conversion tracking.",
  },
  {
    number: "04",
    title: "Launch & Testing",
    description:
      "We launch campaigns and run structured tests to learn from performance.",
  },
  {
    number: "05",
    title: "Review & Optimisation",
    description:
      "We assess results and make considered improvements based on the available data.",
  },
];

const performanceMarketingFocusAreas = [
  {
    number: "01",
    title: "Business objectives",
    description:
      "Campaign goals connected to meaningful business outcomes.",
  },
  {
    number: "02",
    title: "Audience relevance",
    description:
      "Targeting informed by your customers, offer, and market.",
  },
  {
    number: "03",
    title: "Channel strategy",
    description:
      "Paid media choices suited to the audience and campaign objective.",
  },
  {
    number: "04",
    title: "Structured testing",
    description:
      "Measured experiments to learn what resonates with potential customers.",
  },
  {
    number: "05",
    title: "Ongoing optimisation",
    description:
      "Campaign adjustments guided by performance data and relevant indicators.",
  },
];

const performanceMarketingFAQs = [
  {
    question: "What is performance marketing?",
    answer:
      "Performance marketing is a measurable approach to paid campaigns, where activity is planned and assessed against defined business outcomes such as enquiries, purchases, or bookings.",
  },
  {
    question: "Which channels can performance marketing include?",
    answer:
      "Depending on your audience and objectives, campaigns may use paid search, paid social, or other relevant advertising channels. Channel selection is based on where your customers are and how they make decisions.",
  },
  {
    question: "How do you measure campaign performance?",
    answer:
      "We agree on relevant indicators before launch, such as qualified enquiries, purchases, conversion rates, or return on ad spend where appropriate. Reporting helps identify what is working and where campaigns can improve.",
  },
  {
    question: "Do you optimise campaigns after they launch?",
    answer:
      "Yes. We monitor campaign data and make considered adjustments to targeting, creative, and other campaign elements as performance insights become available.",
  },
];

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
          <span className="text-[#0ea4af]"> Business Objectives</span>
        </>
      }
      paragraphs={[
        "Different businesses require different outcomes from paid advertising. An e-commerce business may focus on purchases and return on ad spend, while a professional services company may prioritise qualified enquiries or consultation bookings.",
        "We begin by understanding your business model, target customers, offer, and sales process. This helps determine the most relevant advertising channels, campaign objectives, and performance indicators.",
      ]}
      highlight="Our approach focuses on making informed advertising decisions based on available data rather than increasing spend without a clear strategy."
      image={contentApproachImage}
      imageAlt="Content strategists reviewing marketing performance charts"
      imageClassName="left-[-29.93%] top-0 h-full w-[149.08%] max-w-none object-cover"
    />
    <ServiceCards {...performanceMarketingServiceCards} />
    <FocusAreas
      id="performance-marketing-focus"
      eyebrow="Why Work With Deltaz Media?"
      heading="Performance Marketing With Purpose."
      paragraphs={[
        "We plan campaigns around your business model, customers, and the actions that matter to your organisation.",
        "Our focus is on disciplined campaign management and useful measurement, not spend or clicks in isolation.",
      ]}
      listHeading="Our performance marketing work focuses on:"
      items={performanceMarketingFocusAreas}
    />
    <ProcessFlow
      id="performance-marketing-process"
      heading="Our Performance Marketing Process"
      subtitle="A Measured Cycle of Planning, Testing, and Improvement."
      steps={performanceMarketingProcessSteps}
    />
  <ServiceApproach
  id="dubai-personal-marketing"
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
    <FAQSection items={performanceMarketingFAQs} />

        <CTACard
        id="performance-marketing-cta"
        heading="Make More Informed Advertising Decisions."
        // subheading="That's okay."
        paragraphs={["Deltaz Media helps businesses plan, manage, and optimise paid advertising campaigns based on their audience, budget, and business objectives."]}
        buttons={[
          { label: "Discuss Your Performance Marketing Requirements", href: "/contact" },
          // { label: "See What We've Achieved", href: "/#success-stories" },
        ]}
          headingSize="text-[22px] sm:text-[48px]"
          paragraphSize="text-sm sm:text-base"
      />
    </>
  );
};

export default PerformanceMarketing;
