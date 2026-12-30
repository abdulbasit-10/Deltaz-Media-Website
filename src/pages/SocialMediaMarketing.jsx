import SubpageHero from "../components/services/SubpageHero";
import socialMediaHeroLeft from "../assets/social-media-hero-phone-left.png";
import socialMediaHeroRight from "../assets/social-media-hero-phone-right.png";
import SocialMediaApproach from "../components/social-media-marketing/SocialMediaApproach";
import SocialMediaStrategy from "../components/social-media-marketing/SocialMediaStrategy";
import SocialMediaPlatforms from "../components/social-media-marketing/SocialMediaPlatforms";
import SocialMediaContent from "../components/social-media-marketing/SocialMediaContent";
import SocialMediaCommunity from "../components/social-media-marketing/SocialMediaCommunity";
import SocialMediaProcess from "../components/social-media-marketing/SocialMediaProcess";
import SocialMediaMeasurement from "../components/social-media-marketing/SocialMediaMeasurement";
import SocialMediaCTA from "../components/social-media-marketing/SocialMediaCTA";

import ServiceApproach from "../components/services/ServiceApproach";
import contentApproachImage from "../assets/image4.png";
import ServiceCards from "../components/services/ServiceCards";
import { socialMediaMarketingServiceCards } from "../data/serviceCardSections";
import FAQSection from "../components/services/FAQSection";
import FocusAreas from "../components/common/FocusAreas";
import ProcessFlow from "../components/common/ProcessFlow";
import LocationChips from "../components/common/LocationChips";
import dubaiImage from "../assets/div.png";
import CTACard from "../components/common/CTACard";

const socialMediaFocusAreas = [
  {
    number: "01",
    title: "Platform selection",
    description:
      "Prioritising the channels that make sense for your audience and business.",
  },
  {
    number: "02",
    title: "Content planning",
    description:
      "A practical publishing plan shaped around your goals and brand voice.",
  },
  {
    number: "03",
    title: "Consistent presence",
    description:
      "Clear, recognizable communication across the platforms you use.",
  },
  {
    number: "04",
    title: "Audience engagement",
    description:
      "Thoughtful community interaction that supports ongoing conversations.",
  },
  {
    number: "05",
    title: "Performance insights",
    description:
      "Relevant reporting to understand results and guide future content.",
  },
];

const socialMediaProcessSteps = [
  {
    number: "01",
    title: "Discovery & Goals",
    description:
      "We learn about your business, audience, existing channels, and social media objectives.",
  },
  {
    number: "02",
    title: "Audience & Platform Research",
    description:
      "We assess audience needs and identify the platforms most relevant to your business.",
  },
  {
    number: "03",
    title: "Strategy & Content Plan",
    description:
      "We define messaging, content themes, formats, and a practical publishing plan.",
  },
  {
    number: "04",
    title: "Create & Engage",
    description:
      "We develop agreed content, manage publishing, and support audience interaction.",
  },
  {
    number: "05",
    title: "Review & Refine",
    description:
      "We review relevant performance indicators and use insights to improve future activity.",
  },
];

const socialMediaMarketingFAQs = [
  {
    question: "What is included in social media marketing?",
    answer:
      "Social media marketing can include strategy, platform planning, content creation, publishing, community engagement, and performance reporting. We shape the scope around your business, audience, and priorities.",
  },
  {
    question: "Which social media platforms should my business use?",
    answer:
      "The right platforms depend on your audience, industry, content, and goals. We help identify the channels most relevant to your business rather than recommending every platform by default.",
  },
  {
    question: "Do you create social media content?",
    answer:
      "Yes. We can plan and create content suited to your brand and selected platforms, including campaign and ongoing content. The formats and publishing plan are agreed as part of the strategy.",
  },
  {
    question: "How do you measure social media performance?",
    answer:
      "We use metrics relevant to your objectives, such as reach, engagement, audience growth, website visits, or campaign actions, and report on performance to guide future improvements.",
  },
];

function SocialMediaMarketing() { 
    return <>
    <SubpageHero
      breadcrumb="Our Services / Social Media Marketing"
      eyebrow="Social Media Marketing Services in DUBAI"
      heading="Build a Professional Presence"
      highlightedText="That Represent Your Business."
      paragraphs={[
        "Social media influences how people discover businesses, understand their services, and interact with brands. A well-managed presence helps maintain consistent communication, reach relevant audiences, and support wider marketing activities.",
        "At Deltaz Media, we provide social media marketing services in Dubai and across the UAE, covering strategy, content creation, account management, community engagement, and performance reporting.",
        "Our approach is based on your business objectives, audience, and the platforms most relevant to your market.",
      ]}
      ctaText="Discuss Your Social Media Requirements"
      image={socialMediaHeroLeft}
      secondaryImage={socialMediaHeroRight}
      visualVariant="dual"
      imageAlt="Social media marketing mobile phone imagery"
      visualLabel="Be Seen."
      visualLabelSecondary="Be Followed."
      headingId="social-media-hero-heading"
    />
     <ServiceApproach
      id="content-approach"
      heading={
        <>
          Social Media Marketing
          <br className="hidden sm:block" />
          With a <span className="text-[#0ea4af]">Clear Direction</span>
        </>
      }
      paragraphs={[
        "A consistent social media presence requires more than a regular publishing schedule. Content, messaging, platform selection, and audience engagement need to reflect the business behind the brand.",
        "We develop social media strategies based on audience research, competitor activity, brand positioning, and marketing priorities.",
      ]}
      highlight="Our work connects social media with your wider content marketing and digital strategy to maintain consistent messaging across relevant channels."
      image={contentApproachImage}
      imageAlt="Content strategists reviewing marketing performance charts"
      imageClassName="left-[-29.93%] top-0 h-full w-[149.08%] max-w-none object-cover"
    />
    {/* <SocialMediaApproach /> */}
    <ServiceCards {...socialMediaMarketingServiceCards} />
    {/* <SocialMediaStrategy />
    <SocialMediaPlatforms />
    <SocialMediaContent />
    <SocialMediaCommunity />
    <SocialMediaProcess />
    <SocialMediaMeasurement /> */}

    <ProcessFlow
      id="social-media-process-flow"
      heading="Our Social Media Process"
      subtitle="A Consistent Approach From Strategy to Engagement."
      steps={socialMediaProcessSteps}
    />
        <FocusAreas
      id="social-media-focus"
      eyebrow="Why Work With Deltaz Media?"
      heading="Social Media With a Clear Direction."
      paragraphs={[
        "We connect platform choices, content, and audience engagement to your business priorities.",
        "Our approach is designed to build a consistent and relevant social media presence rather than posting without a plan.",
      ]}
      listHeading="Our social media work focuses on:"
      items={socialMediaFocusAreas}
    />
   <ServiceApproach
  id="dubai-media-marketing"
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
    <FAQSection items={socialMediaMarketingFAQs} />
    {/* <SocialMediaCTA /> */}
      <CTACard
        id="social-media-cta"
        heading="Build a More Consistent Social Media Presence."
        // subheading="That's okay."
        paragraphs={["Deltaz Media helps businesses plan, create, and manage social media content that reflects their brand and supports their marketing objectives."]}
        buttons={[
          { label: "Discuss Your Social Media Requirements", href: "/contact" },
          // { label: "See What We've Achieved", href: "/#success-stories" },
        ]}
          headingSize="text-[22px] sm:text-[42px]"
          paragraphSize="text-sm sm:text-base"
      />
    </>; }
export default SocialMediaMarketing;
