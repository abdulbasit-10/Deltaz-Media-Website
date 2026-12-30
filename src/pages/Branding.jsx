import SubpageHero from "../components/services/SubpageHero";
import personalBrandImage from "../assets/personal-branding-hero.png";
import dubaiImage from "../assets/div.png";
import BrandingExperience from "../components/branding/brandingexperience";
import BrandingServices from "../components/branding/BrandingServices";
import BrandingThoughtLeadership from "../components/branding/BrandingThoughtLeadership";
import BrandingMethodology from "../components/branding/BrandingMethodology";
import BrandingWhy from "../components/branding/BrandingWhy";
import BrandingDeltaz from "../components/branding/BrandingDeltaz";
import BrandingCTA from "../components/branding/BrandingCTA";
import ServiceApproach from "../components/services/ServiceApproach";
import contentApproachImage from "../assets/image4.png";
import ServiceCards from "../components/services/ServiceCards";
import { personalBrandingServiceCards } from "../data/serviceCardSections";
import FAQSection from "../components/services/FAQSection";
import FocusAreas from "../components/common/FocusAreas";
import ProcessFlow from "../components/common/ProcessFlow";
import LocationChips from "../components/common/LocationChips";
import CTACard from "../components/common/CTACard";

const personalBrandingFocusAreas = [
  {
    number: "01",
    title: "Professional positioning",
    description:
      "A clear understanding of your expertise, strengths, and audience.",
  },
  {
    number: "02",
    title: "Consistent messaging",
    description:
      "A professional voice that reflects your experience and perspective.",
  },
  {
    number: "03",
    title: "Thought leadership",
    description:
      "Useful insights that communicate your knowledge and point of view.",
  },
  {
    number: "04",
    title: "LinkedIn presence",
    description:
      "Profile and content support aligned with your professional objectives.",
  },
  {
    number: "05",
    title: "Sustainable visibility",
    description:
      "A practical approach to showing up consistently across relevant channels.",
  },
];

const personalBrandingFAQs = [
  {
    question: "What is personal branding?",
    answer:
      "Personal branding is the way your expertise, experience, and professional perspective are presented to clients, peers, and your wider industry. A clear personal brand helps people understand what you do and what you bring to your field.",
  },
  {
    question: "Who can benefit from personal branding services?",
    answer:
      "Founders, executives, consultants, and other professionals can benefit when they want to communicate their expertise more consistently and build a stronger professional presence.",
  },
  {
    question: "What does your personal branding service include?",
    answer:
      "Depending on your needs, support can include positioning, profile optimisation, LinkedIn management, thought leadership, and strategic content. We define the scope around your objectives and preferred level of involvement.",
  },
  {
    question: "Do you help with LinkedIn content and profile management?",
    answer:
      "Yes. We can help refine your LinkedIn profile and plan or manage content that reflects your professional expertise, positioning, and communication goals.",
  },
];

const steps = [
  {
    number: "01",
    title: "Research & Discovery",
    description:
      "We review your professional background, industry, audience, existing digital presence, and personal branding objectives.",
  },
  {
    number: "02",
    title: "Brand Positioning",
    description:
      "We define your core messaging, areas of expertise, professional narrative, and content direction.",
  },
  {
    number: "03",
    title: "Profile & Content Development",
    description:
      "We refine relevant professional profiles and develop content aligned with your positioning and communication style.",
  },
  {
    number: "04",
    title: "Publishing & Engagement",
    description:
      "We support content distribution and engagement activities across agreed platforms.",
  },
  {
    number: "05",
    title: "Performance Review",
    description:
      "We assess relevant indicators, including profile activity, audience engagement, content performance, and professional enquiries where measurable.",
  },
];

function Branding() {
  return (
    <>
      <SubpageHero
        breadcrumb="Our Services / Personal Branding"
        eyebrow="Personal Branding Agency in DUBAI"
        heading="Build a Professional Presence"
        highlightedText="That Represent Your Business."
        paragraphs={[
          "Your professional reputation influences how clients, partners, and industry peers perceive you. A clear personal brand helps communicate your experience, establish credibility, and present your expertise to the right audience.",
          "At Deltaz Media, we provide personal branding services in Dubai for CEOs, founders, entrepreneurs, and executives. We combine brand positioning, LinkedIn management, thought leadership, and strategic content to develop a professional presence that supports your individual and business objectives.",
        ]}
        ctaText="Discuss Your Personal Brand"
        image={personalBrandImage}
        imageAlt="Professional personal branding podcast recording"
        visualLabel="Your Story,"
        visualLabelSecondary="Your Brand"
        visualStatus="Now Recording"
        headingId="personal-branding-hero-heading"
      />

      <ServiceApproach
      id="content-approach"
      heading={
        <>
         <span className="text-[#0ea4af]">Personal Branding</span>  Beyond 
          <br className="hidden sm:block" /> Social Media
        </>
      }
      paragraphs={[
        "Personal branding is more than maintaining an active LinkedIn profile or regularly publishing content. It involves how your experience, expertise, and professional identity are communicated across relevant platforms.",
        "We develop content strategies based on audience research, search behaviour, competitor insights, and business priorities. This helps establish consistent messaging and ensures content supports wider digital marketing efforts.",
      ]}
      highlight="Our focus is on creating useful, relevant content rather than increasing publishing volume without a clear objective."
      image={contentApproachImage}
      imageAlt="Content strategists reviewing marketing performance charts"
      imageClassName="left-[-29.93%] top-0 h-full w-[149.08%] max-w-none object-cover"
    />
      <ServiceCards {...personalBrandingServiceCards} />
      {/* <BrandingExperience /> */}
      {/* <BrandingServices /> */}
      {/* <BrandingThoughtLeadership /> */}
      {/* <BrandingMethodology /> */}
      {/* <BrandingWhy />
      <BrandingDeltaz /> */}
     <ProcessFlow
      id="branding-process"
      heading="Our Approach to Personal Branding"
      subtitle="A Structured Process With a Clear Direction."
      steps={steps}
    />
      <FocusAreas
        id="personal-branding-focus"
        eyebrow="Why Work With Deltaz Media?"
        heading="A Personal Brand Built Around Your Expertise."
        paragraphs={[
          "We help professionals communicate what they do, what they know, and what they want to be recognised for.",
          "Our approach brings positioning, messaging, and content together to support a credible and consistent professional presence.",
        ]}
        listHeading="Our personal branding work focuses on:"
        items={personalBrandingFocusAreas}
      />
<ServiceApproach
  id="branding-dubai"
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
      <FAQSection items={personalBrandingFAQs} />
      {/* <BrandingCTA /> */}
         <CTACard
        id="branding-cta"
        heading="Build a Personal Brand That Reflects Your Experience."
        // subheading="That's okay."
        paragraphs={["Your professional presence should communicate your expertise accurately and consistently.Deltaz Media helps you develop the positioning, content, and digital presence needed to support your professional objectives."]}
        buttons={[
          { label: "Discuss Your Personal Branding Requirements", href: "/contact" },
          // { label: "See What We've Achieved", href: "/#success-stories" },
        ]}
          headingSize="text-[22px] sm:text-[44px]"
          paragraphSize="text-sm sm:text-base"
      />

    </>
  );
}

export default Branding;
